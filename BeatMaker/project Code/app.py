from flask import Flask, render_template, request, jsonify
import json

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/beginner')
def beginner():
    return render_template('beginner.html', sounds=[f'sound{i}.mp3' for i in range(1, 5)])
@app.route('/intermediate')
def intermediate():
    return render_template('intermediate.html', sounds=[f'sound{i}.mp3' for i in range(1, 17)])

@app.route('/advanced')
def advanced():
    return render_template('advanced.html', sounds=[f'sound{i}.mp3' for i in range(1, 37)])

@app.route('/save', methods=['POST'])
def save():
    data = request.json
    with open("recording.json", "w") as file:
        json.dump(data, file)
    return jsonify({"message": "Recording saved!"})

@app.route('/load', methods=['GET'])
def load():
    try:
        with open("recording.json", "r") as file:
            data = json.load(file)
        return jsonify(data)
    except FileNotFoundError:
        return jsonify({"message": "No saved recording found"}), 404

if __name__ == '__main__':
    app.run(debug=True)

