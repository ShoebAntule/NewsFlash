from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os
import json

# --- 1. SETUP & IMPORTS ---
# Add pipeline folders to system path so Python can find them
sys.path.append(os.path.join(os.getcwd(), "news_pipeline"))
sys.path.append(os.path.join(os.getcwd(), "scraper"))  # <--- NEW: Added Scraper Path
sys.path.append(os.path.join(os.getcwd(), "flashcard_pipeline"))

# Import pipeline logic (handling potential path errors)
try:
    from news_pipeline.newspipe import get_all_news

    # <--- NEW: Import Scraper Logic
    from scraper.run_content_pipeline import run_pipeline as run_content_scraper

    # We rename main to run_flashpipe to avoid confusion
    from flashcard_pipeline.flashpipe import main as run_flashpipe
except ImportError as e:
    print(f"Error finding pipeline files: {e}")
    sys.exit(1)

RESULTS_FILE = "resultsgen.json"

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/run-pipeline', methods=['POST'])
def run_pipeline():
    data = request.get_json()
    keyword = data.get('keyword')
    if not keyword:
        return jsonify({'error': 'Keyword required'}), 400

    try:
        # --- PHASE 1: NEWS FETCHING ---
        news_data = get_all_news(keyword)

        # Clean Data (Remove embeddings if present)
        for article in news_data:
            article.pop("embedding", None)

        # Save Intermediate JSON (Required for Scraper)
        with open(RESULTS_FILE, "w", encoding="utf-8") as f:
            json.dump(news_data, f, indent=2)

        # --- PHASE 2: CONTENT SCRAPING ---
        run_content_scraper()

        # --- PHASE 3: FLASHCARD GENERATION ---
        run_flashpipe()

        # Load the results
        with open(RESULTS_FILE, "r", encoding="utf-8") as f:
            results = json.load(f)

        return jsonify(results)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
