
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

LANGUAGES = {
    "auto": "autodetect",
    "en": "en",
    "mr": "mr",
    "hi": "hi",
    "fr": "fr",
    "de": "de",
    "es": "es",
    "ja": "ja",
    "zh": "zh-CN"
}

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/translate", methods=["POST"])
def translate():
    data = request.get_json(silent=True) or {}

    text = data.get("text", "").strip()
    source = data.get("source", "auto")
    target = data.get("target", "mr")

    if not text:
        return jsonify({"error": "Please enter some text."}), 400

    source = LANGUAGES.get(source, source)
    target = LANGUAGES.get(target, target)

    try:
        url = "https://api.mymemory.translated.net/get"

        response = requests.get(
            url,
            params={
                "q": text,
                "langpair": f"{source}|{target}"
            },
            timeout=15
        )

        response.raise_for_status()
        result = response.json()

        if result.get("responseStatus") != 200:
            return jsonify({
                "error": result.get("responseDetails", "Translation failed.")
            }), 500

        translation = result["responseData"]["translatedText"]

        return jsonify({"translation": translation})

    except requests.RequestException as e:
        print("API Error:", e)
        return jsonify({
            "error": "Translation service unavailable. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
