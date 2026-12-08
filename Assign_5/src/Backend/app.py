import os
from flask import Flask, request
from pymongo import MongoClient
from dotenv import load_dotenv
load_dotenv()


MONGO_URI = os.environ["MONGO_URI"]
print(f"Connecting to MongoDB at: {MONGO_URI}")  # Debugging line to check the URI
client = MongoClient(MONGO_URI)

app = Flask(__name__)


@app.route('/health', methods=['GET'])  
def home():
   return "up and running"

#Task  post route to handle the form submission and save to DB
@app.route('/signup', methods=['POST'])
def submit_user():
    form_data = request.form
    name = form_data.get('name', '').strip()
    email = form_data.get('email', '').strip()
    password = form_data.get('password', '')
    if not name or not email or not password.strip():
        return {"error": "Name, email, and password are required."}, 400
    print(f"Received form data: name={name}, email={email}, password={'*' * len(password)}")  # Mask the password in logs

    try:
        db = client['user_data']
        collection = db['users']
        user_data = {
            'name': name,
            'email': email,
            'password': password
        }
        collection.insert_one(user_data)
        return {"message": "Success"}
    except Exception as e:
        print(e)
        app.logger.exception("Could not save signup")
        return {"error": "Could not save signup."}, 500

if __name__ == '__main__':
    app.run(host='0.0.0.0',port=4000,debug=True)