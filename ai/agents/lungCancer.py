import tensorflow as tf
import numpy as np
import json
import os
import google.generativeai as genai
from tensorflow.keras.preprocessing import image
from tensorflow.keras.applications.efficientnet import preprocess_input
from typing import List, Dict, Optional

class LungCancerDiagnostics:
    def __init__(self, model_dir: Optional[str] = None):
        """
        Initialize the Lung Cancer Diagnostics agent.
        
        Args:
            model_dir: Optional, path to the directory containing the model and assets.
                       Defaults to relative path from this script.
        """
        # Determine paths relative to this script if not provided
        if model_dir is None:
            # Current script is in ai/agents/
            base_path = os.path.dirname(os.path.abspath(__file__))
            # Models are in ai/models/lungCancer/
            self.model_dir = os.path.join(base_path, "..", "models", "lungCancer")
        else:
            self.model_dir = model_dir

        self.model_path = self.model_dir
        self.class_mapping_path = os.path.join(self.model_dir, "assets", "class_mapping.json")
        self.img_shape = (224, 224)
        self.confidence_threshold = 0.70

        # Initialize components
        self.class_names = self._load_class_mapping()
        self.model = self._load_model()
        self._configure_llm()

    def _load_class_mapping(self) -> List[Optional[str]]:
        if not os.path.exists(self.class_mapping_path):
            raise FileNotFoundError(f"Class mapping not found at: {self.class_mapping_path}")
            
        with open(self.class_mapping_path) as f:
            class_indices = json.load(f)
        
        class_names = [None] * len(class_indices)
        for name, idx in class_indices.items():
            class_names[idx] = name
        return class_names

    def _load_model(self):
        if not os.path.exists(self.model_path):
             raise FileNotFoundError(f"Model not found at: {self.model_path}")
        
        print(f"Loading model from {self.model_path}...")
        loaded_model = tf.saved_model.load(self.model_path)
        return loaded_model.signatures["serve"]

    def _configure_llm(self):
        api_key = os.environ.get("GEMINI_API_KEY","AIzaSyDwXLfyhOcR_dtBy-Jdx4nszGnZVCRmPLk")
        if not api_key:
            print("Warning: GEMINI_API_KEY not found in environment. LLM features will be disabled.")
            self.llm_model = None
            return

        genai.configure(api_key=api_key)
        self.llm_model = genai.GenerativeModel('gemini-2.5-flash')

    def validate_image(self, path: str) -> None:
        if not os.path.exists(path):
            raise FileNotFoundError(f"Image not found: {path}")

        if not path.lower().endswith((".png", ".jpg", ".jpeg")):
            raise ValueError("Invalid image format. Supported formats: .png, .jpg, .jpeg")

        try:
            _ = image.load_img(path)
        except Exception as e:
            raise ValueError(f"Corrupted or unreadable image: {e}")

    def preprocess_batch(self, image_paths: List[str]) -> tf.Tensor:
        batch = []
        for path in image_paths:
            self.validate_image(path)
            img = image.load_img(path, target_size=self.img_shape)
            img = image.img_to_array(img)
            batch.append(img)

        batch = np.array(batch, dtype=np.float32)
        batch = preprocess_input(batch)
        return tf.convert_to_tensor(batch, dtype=tf.float32)

    def generate_llm_report(self, diagnosis: str, confidence: float, class_probs: Dict[str, float]) -> str:
        if not self.llm_model:
            return "LLM Report unavailable (Missing API Key)."

        prompt = f"""
        Act as a refined medical AI assistant specialized in oncology. 
        Analyze the following lung cancer classification result:
        
        - PRIMARY DIAGNOSIS: {diagnosis}
        - CONFIDENCE SCORE: {confidence:.2%}
        
        Detailed Class Probabilities:
        {json.dumps(class_probs, indent=2)}
        
        Please provide a professional Medical Imaging Report structure with:
        1. **Summary of Findings**: State the detected classification clearly.
        2. **Confidence Assessment**: Interpret the model's confidence level. 
           (Note: If confidence is below {self.confidence_threshold:.0%}, this is considered LOW confidence/Inconclusive).
        3. **Clinical Recommendation**: Suggest typically appropriate next steps for a radiologist or oncologist based on this specific type of finding (e.g., biopsy, further scans). 
           *Disclaimer: State clearly that this is an AI-assisted analysis and not a final medical diagnosis.*
        
        Keep the tone professional, objective, and empathetic.
        """
        
        try:
            response = self.llm_model.generate_content(prompt)
            return response.text
        except Exception as e:
            return f"Error generating LLM report: {e}"

    def run_inference(self, image_paths: List[str]) -> List[Dict]:
        batch = self.preprocess_batch(image_paths)
        outputs = self.model(batch)
        
        # Determine the key for logits (usually first key in signature output)
        output_key = list(outputs.keys())[0]
        logits = outputs[output_key]
        probs = tf.nn.softmax(logits, axis=1).numpy()

        results = []
        for i, path in enumerate(image_paths):
            confidence = float(np.max(probs[i]))
            class_id = int(np.argmax(probs[i]))

            if confidence < self.confidence_threshold:
                diagnosis = "REJECTED_LOW_CONFIDENCE"
            else:
                diagnosis = self.class_names[class_id]

            class_probabilities = {
                str(self.class_names[j]): float(probs[i][j])
                for j in range(len(self.class_names))
            }

            # Generate Report
            # Only generate report for the single image being processed currently
            report = self.generate_llm_report(diagnosis, confidence, class_probabilities)

            results.append({
                "image": os.path.basename(path),
                "diagnosis": diagnosis,
                "confidence": confidence,
                "class_probabilities": class_probabilities,
                "llm_report": report
            })

        return results

# Example usage (for testing when run directly)
if __name__ == "__main__":
    # Ensure GEMINI_API_KEY is set in your env
    try:
        agent = LungCancerDiagnostics()
        print("Agent initialized successfully.")
    except Exception as e:
        print(f"Initialization Failed: {e}")
