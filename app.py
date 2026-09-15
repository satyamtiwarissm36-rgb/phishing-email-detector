from flask import Flask, render_template, request, jsonify
import re

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/analyze", methods=["POST"])
def analyze():
    data = request.get_json(silent=True) or {}
    email = data.get("email", "").strip()

    if not email:
        return jsonify({"error": "Please enter email content."}), 400

    score = 0
    findings = []

    def add(points, title, detail):
        nonlocal score
        score += points
        findings.append({"title": title, "detail": detail})

    if re.search(r"urgent|immediately|act now|account will be suspended|final warning", email, re.I):
        add(20, "Urgent or threatening language",
            "The email pressures you to act quickly or threatens account consequences.")

    if re.search(r"password|otp|one[- ]time password|pin|cvv|credit card|bank details|login credentials", email, re.I):
        add(25, "Sensitive information requested",
            "The message appears to request passwords, OTPs, banking details, or other secrets.")

    urls = re.findall(r"https?://[^\s]+|www\.[^\s]+", email, re.I)
    if urls:
        add(15, "Link detected",
            f"Found {len(urls)} link(s). Verify the destination before opening them.")

    if re.search(r"bit\.ly|tinyurl|t\.co|goo\.gl|cutt\.ly", email, re.I):
        add(15, "Shortened link detected",
            "A shortened URL can hide the actual destination.")

    if re.search(r"verify your account|confirm your identity|unlock your account|security alert|unusual activity", email, re.I):
        add(12, "Common phishing theme",
            "The message uses a theme commonly seen in phishing emails.")

    if re.search(r"paypa1|micros0ft|amaz0n|g00gle|faceb00k|security-verification", email, re.I):
        add(18, "Suspicious brand/domain wording",
            "The message may be imitating a trusted organization.")

    if re.search(r"dear customer|dear user|dear sir|dear madam", email, re.I):
        add(5, "Generic greeting",
            "A generic greeting can be a warning sign.")

    score = min(score, 100)
    return jsonify({"score": score, "findings": findings})

@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "message": "Flask backend is running"})

if __name__ == "__main__":
    app.run(debug=True)
