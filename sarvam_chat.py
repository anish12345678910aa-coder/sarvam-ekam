import os

from sarvamai import SarvamAI

with open(".env") as f:
    for line in f:
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, _, value = line.partition("=")
            os.environ.setdefault(key.strip(), value.strip())

api_key = os.environ.get("SARVAM_API_KEY")
if not api_key:
    raise SystemExit("SARVAM_API_KEY is empty. Paste your key into .env first.")

client = SarvamAI(api_subscription_key=api_key, headers={"Authorization": f"Bearer {api_key}"})

response = client.chat.completions(
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
    model="sarvam-105b-conversations",
)

print(response.choices[0].message.content)
