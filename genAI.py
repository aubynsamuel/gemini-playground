import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

api_key = os.getenv("API_KEY")
client = genai.Client(api_key=api_key)

response = client.models.generate_content(
    model="gemini-2.5-flash-lite",
    contents="Give me a short poem about the sea.",
)

# Write response to the file response.md
with open("response.md", "w") as file:
    file.write(response.text)

# Print the content of response.md
print(open("response.md", "r").read())
