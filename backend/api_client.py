import requests
from typing import List, Dict, Optional


def fetch_baseball_data() -> Optional[List[Dict]]:
    """
    Fetches baseball player data from the API.
    
    Returns:
        List of player dictionaries if successful, None if request fails
    """
    url = "https://api.hirefraction.com/api/test/baseball"
    
    try:
        response = requests.get(url)
        response.raise_for_status()  # Raises an HTTPError for bad responses
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching baseball data: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(f"Status code: {e.response.status_code}")
        return None

