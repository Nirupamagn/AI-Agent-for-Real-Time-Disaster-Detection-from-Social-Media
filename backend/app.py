from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return "Backend ready for Disaster Detection Web App!"

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json()
    tweet = data.get("tweet", "")

    # Very basic keyword check
    keywords = ["flood", "earthquake", "cyclone", "fire", "landslide", "outbreak"]
    detected = any(word in tweet.lower() for word in keywords)

    if detected:
        return jsonify({"result": "Disaster Detected", "type": "Flood"})
    else:
        return jsonify({"result": "No Disaster"})

if __name__ == '__main__':
    app.run(debug=True)
