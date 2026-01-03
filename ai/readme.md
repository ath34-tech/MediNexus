## How to use Reports

from ai.agents.lungCancer import LungCancerDiagnostics
# Initialize
agent = LungCancerDiagnostics()
# Run Inference
results = agent.run_inference(["./testfile.png"])
# Check Results
for res in results:
    print(f"Diagnosis: {res['diagnosis']}")
    print(f"Report: {res['llm_report']}")