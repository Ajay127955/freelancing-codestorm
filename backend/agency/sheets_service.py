import os
import json
import logging
from django.conf import settings
from google.oauth2 import service_account
from googleapiclient.discovery import build

logger = logging.getLogger(__name__)

# Fallback file path
FALLBACK_FILE = os.path.join(settings.BASE_DIR, 'db_fallback.json')

# Default data for fallback and initializing Google Sheets
DEFAULT_DATA = {
    "contacts": [],
    "projects": [
        {
            "id": "1",
            "title": "AI Email Tracking Engine",
            "description": "An intelligent backend system that parses incoming emails, extracts action items, and schedules daily workflow tasks automatically like a personal assistant.",
            "tech_stack": "Python, Django, OpenAI, IMAP, Celery",
            "live_url": "https://email-tracker.codestorm.agency",
            "github_url": "https://github.com/codestorm-agency/ai-email-tracker",
            "image_url": "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=600&q=80"
        },
        {
            "id": "2",
            "title": "CodeStorm Platform",
            "description": "A collaborative portal for young creators to build, share, and launch SaaS projects.",
            "tech_stack": "Next.js, Node.js, Tailwind, MongoDB",
            "live_url": "https://platform.codestorm.agency",
            "github_url": "https://github.com/codestorm-agency/platform",
            "image_url": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
        },
        {
            "id": "3",
            "title": "Productive Flow Website",
            "description": "An intuitive platform designed to track employee tasks, monitor work progress in real-time, and streamline team workflows.",
            "tech_stack": "React, Node.js, Express, MongoDB, Tailwind",
            "live_url": "https://productiveflow.codestorm.agency",
            "github_url": "https://github.com/codestorm-agency/productive-flow",
            "image_url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "services": [
        {
            "id": "1",
            "title": "Web Development",
            "description": "We build lightning-fast, high-performance web applications using React, Django, and modern tech stacks.",
            "icon": "globe"
        },
        {
            "id": "2",
            "title": "AI & Automation",
            "description": "Integrating cutting-edge AI models (OpenAI, Gemini) into your business workflows to automate tasks.",
            "icon": "cpu"
        },
        {
            "id": "3",
            "title": "UI/UX Design",
            "description": "Crafting beautiful, interactive, and user-centric interfaces designed to wow your users.",
            "icon": "palette"
        }
    ],
    "team": [
        {
            "id": "1",
            "name": "Ajay",
            "role": "Founder & Lead Developer",
            "bio": "Passionate 19-year-old developer focused on AI integrations, backend systems, and crafting responsive user experiences.",
            "linkedin": "https://linkedin.com/in/ajay",
            "github": "https://github.com/ajay",
            "photo_url": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80"
        },
        {
            "id": "2",
            "name": "Ram Venu",
            "role": "Frontend Developer, Video Editor",
            "bio": "Builds responsive user interfaces and creates engaging video content for projects and social media.",
            "linkedin": "https://linkedin.com/in/ramvenu",
            "github": "https://github.com/ramvenu",
            "photo_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
        },
        {
            "id": "3",
            "name": "Swaroop",
            "role": "Content Creator, AI Video Developer",
            "bio": "Produces creative content and develops AI-powered videos to improve engagement and storytelling.",
            "linkedin": "https://linkedin.com/in/swaroop",
            "github": "https://github.com/swaroop",
            "photo_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
        },
        {
            "id": "4",
            "name": "Mahesh",
            "role": "Social Media Handler, New Trend Explorer",
            "bio": "Manages social media platforms, researches emerging trends, and identifies new opportunities for audience growth.",
            "linkedin": "https://linkedin.com/in/mahesh",
            "github": "https://github.com/mahesh",
            "photo_url": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80"
        }
    ]
}

TAB_COLUMNS = {
    "contacts": ["id", "name", "email", "message", "timestamp"],
    "projects": ["id", "title", "description", "tech_stack", "live_url", "github_url", "image_url"],
    "services": ["id", "title", "description", "icon"],
    "team": ["id", "name", "role", "bio", "linkedin", "github", "photo_url"]
}

def init_fallback_file():
    if not os.path.exists(FALLBACK_FILE):
        try:
            with open(FALLBACK_FILE, 'w') as f:
                json.dump(DEFAULT_DATA, f, indent=4)
            logger.info(f"Initialized local fallback database file: {FALLBACK_FILE}")
        except Exception as e:
            logger.error(f"Error creating local fallback DB: {e}")

init_fallback_file()

def load_fallback_db():
    try:
        if os.path.exists(FALLBACK_FILE):
            with open(FALLBACK_FILE, 'r') as f:
                return json.load(f)
        return DEFAULT_DATA
    except Exception as e:
        logger.error(f"Error loading fallback DB: {e}")
        return DEFAULT_DATA

def save_fallback_db(db):
    try:
        with open(FALLBACK_FILE, 'w') as f:
            json.dump(db, f, indent=4)
    except Exception as e:
        logger.error(f"Error saving fallback DB: {e}")

def verify_and_init_tabs(service, spreadsheet_id):
    try:
        # Retrieve existing sheets
        meta = service.spreadsheets().get(spreadsheetId=spreadsheet_id).execute()
        existing_tabs = [sheet['properties']['title'] for sheet in meta.get('sheets', [])]
        
        requests = []
        tabs_to_create = []
        
        for tab in TAB_COLUMNS.keys():
            if tab not in existing_tabs:
                tabs_to_create.append(tab)
                requests.append({
                    "addSheet": {
                        "properties": {
                            "title": tab
                        }
                    }
                })
                
        if requests:
            body = {"requests": requests}
            service.spreadsheets().batchUpdate(spreadsheetId=spreadsheet_id, body=body).execute()
            logger.info(f"Created missing sheets: {tabs_to_create}")
            
        # Write headers and default data for newly created sheets
        for tab in TAB_COLUMNS.keys():
            # Check if tab is empty
            result = service.spreadsheets().values().get(
                spreadsheetId=spreadsheet_id, 
                range=f"{tab}!A1:Z1"
            ).execute()
            values = result.get('values', [])
            
            if not values:
                # Sheet is empty, write headers and default mock data
                headers = TAB_COLUMNS[tab]
                rows_to_write = [headers]
                
                # Populate with mock data (excluding contacts which should start empty)
                if tab in DEFAULT_DATA and DEFAULT_DATA[tab]:
                    for item in DEFAULT_DATA[tab]:
                        row = [item.get(col, '') for col in headers]
                        rows_to_write.append(row)
                        
                service.spreadsheets().values().update(
                    spreadsheetId=spreadsheet_id,
                    range=f"{tab}!A1",
                    valueInputOption="USER_ENTERED",
                    body={"values": rows_to_write}
                ).execute()
                logger.info(f"Initialized headers and sample data in sheet: {tab}")
    except Exception as e:
        logger.error(f"Error during verify_and_init_tabs: {e}")

def get_sheets_service():
    spreadsheet_id = getattr(settings, 'GOOGLE_SHEETS_SPREADSHEET_ID', '')
    creds_path = getattr(settings, 'GOOGLE_SERVICE_ACCOUNT_JSON', '')
    
    # Try environment variable first for cloud-native deployment (like Render)
    creds_json_data = os.getenv('GOOGLE_SERVICE_ACCOUNT_JSON_DATA', '')

    if not spreadsheet_id:
        return None, None

    try:
        scopes = ['https://www.googleapis.com/auth/spreadsheets']
        
        if creds_json_data:
            info = json.loads(creds_json_data)
            creds = service_account.Credentials.from_service_account_info(info, scopes=scopes)
        elif creds_path and os.path.exists(creds_path):
            creds = service_account.Credentials.from_service_account_file(creds_path, scopes=scopes)
        else:
            return None, None
            
        service = build('sheets', 'v4', credentials=creds)
        
        # Verify connectivity by getting spreadsheet metadata
        # Also auto-initialize tabs if they are missing
        verify_and_init_tabs(service, spreadsheet_id)
        
        return service, spreadsheet_id
    except Exception as e:
        logger.error(f"Failed to connect to Google Sheets API: {e}. Falling back to local database.")
        return None, None

def read_sheet(tab_name):
    service, spreadsheet_id = get_sheets_service()
    if not service:
        db = load_fallback_db()
        return db.get(tab_name, [])
        
    try:
        result = service.spreadsheets().values().get(
            spreadsheetId=spreadsheet_id, 
            range=f"{tab_name}!A:Z"
        ).execute()
        rows = result.get('values', [])
        if not rows:
            return []
            
        headers = rows[0]
        data = []
        for row in rows[1:]:
            padded_row = row + [''] * (len(headers) - len(row))
            data.append(dict(zip(headers, padded_row)))
        return data
    except Exception as e:
        logger.error(f"Error reading from Google Sheets ({tab_name}): {e}. Using local fallback.")
        db = load_fallback_db()
        return db.get(tab_name, [])

def append_row(tab_name, row_data):
    existing_items = read_sheet(tab_name)
    max_id = 0
    for item in existing_items:
        try:
            max_id = max(max_id, int(item.get('id', 0)))
        except ValueError:
            pass
    new_id = str(max_id + 1)
    
    row_data = row_data.copy()
    row_data['id'] = new_id
    
    service, spreadsheet_id = get_sheets_service()
    if not service:
        db = load_fallback_db()
        if tab_name not in db:
            db[tab_name] = []
        db[tab_name].append(row_data)
        save_fallback_db(db)
        return row_data
        
    try:
        headers = TAB_COLUMNS[tab_name]
        row_values = [str(row_data.get(col, '')) for col in headers]
        
        service.spreadsheets().values().append(
            spreadsheetId=spreadsheet_id,
            range=f"{tab_name}!A:Z",
            valueInputOption="USER_ENTERED",
            body={"values": [row_values]}
        ).execute()
        return row_data
    except Exception as e:
        logger.error(f"Error appending row in Google Sheets ({tab_name}): {e}. Using local fallback.")
        db = load_fallback_db()
        if tab_name not in db:
            db[tab_name] = []
        db[tab_name].append(row_data)
        save_fallback_db(db)
        return row_data

def update_row(tab_name, item_id, row_data):
    service, spreadsheet_id = get_sheets_service()
    if not service:
        db = load_fallback_db()
        items = db.get(tab_name, [])
        updated = False
        for i, item in enumerate(items):
            if str(item.get('id')) == str(item_id):
                updated_item = item.copy()
                updated_item.update(row_data)
                updated_item['id'] = str(item_id)
                items[i] = updated_item
                updated = True
                break
        if updated:
            db[tab_name] = items
            save_fallback_db(db)
            return True
        return False
        
    try:
        result = service.spreadsheets().values().get(
            spreadsheetId=spreadsheet_id, 
            range=f"{tab_name}!A:Z"
        ).execute()
        rows = result.get('values', [])
        if not rows:
            return False
            
        headers = rows[0]
        try:
            id_index = headers.index('id')
        except ValueError:
            return False
            
        row_idx = -1
        for i, row in enumerate(rows[1:], start=2):
            if len(row) > id_index and str(row[id_index]) == str(item_id):
                row_idx = i
                break
                
        if row_idx == -1:
            return False
            
        existing_row = rows[row_idx - 1]
        row_values = []
        for col in headers:
            if col in row_data:
                row_values.append(str(row_data[col]))
            else:
                try:
                    col_idx = headers.index(col)
                    row_values.append(existing_row[col_idx] if col_idx < len(existing_row) else '')
                except ValueError:
                    row_values.append('')
        
        service.spreadsheets().values().update(
            spreadsheetId=spreadsheet_id,
            range=f"{tab_name}!A{row_idx}",
            valueInputOption="USER_ENTERED",
            body={"values": [row_values]}
        ).execute()
        return True
    except Exception as e:
        logger.error(f"Error updating row in Google Sheets ({tab_name}): {e}. Using local fallback.")
        db = load_fallback_db()
        items = db.get(tab_name, [])
        updated = False
        for i, item in enumerate(items):
            if str(item.get('id')) == str(item_id):
                updated_item = item.copy()
                updated_item.update(row_data)
                updated_item['id'] = str(item_id)
                items[i] = updated_item
                updated = True
                break
        if updated:
            db[tab_name] = items
            save_fallback_db(db)
            return True
        return False

def delete_row(tab_name, item_id):
    service, spreadsheet_id = get_sheets_service()
    if not service:
        db = load_fallback_db()
        items = db.get(tab_name, [])
        new_items = [item for item in items if str(item.get('id')) != str(item_id)]
        if len(new_items) < len(items):
            db[tab_name] = new_items
            save_fallback_db(db)
            return True
        return False
        
    try:
        result = service.spreadsheets().values().get(
            spreadsheetId=spreadsheet_id, 
            range=f"{tab_name}!A:Z"
        ).execute()
        rows = result.get('values', [])
        if not rows:
            return False
            
        headers = rows[0]
        try:
            id_index = headers.index('id')
        except ValueError:
            return False
            
        row_idx = -1
        for i, row in enumerate(rows[1:], start=1):
            if len(row) > id_index and str(row[id_index]) == str(item_id):
                row_idx = i
                break
                
        if row_idx == -1:
            return False
            
        meta = service.spreadsheets().get(spreadsheetId=spreadsheet_id).execute()
        sheet_id = None
        for sheet in meta.get('sheets', []):
            if sheet['properties']['title'] == tab_name:
                sheet_id = sheet['properties']['sheetId']
                break
                
        if sheet_id is None:
            return False
            
        body = {
            "requests": [
                {
                    "deleteDimension": {
                        "range": {
                            "sheetId": sheet_id,
                            "dimension": "ROWS",
                            "startIndex": row_idx,
                            "endIndex": row_idx + 1
                        }
                    }
                }
            ]
        }
        service.spreadsheets().batchUpdate(spreadsheetId=spreadsheet_id, body=body).execute()
        return True
    except Exception as e:
        logger.error(f"Error deleting row in Google Sheets ({tab_name}): {e}. Using local fallback.")
        db = load_fallback_db()
        items = db.get(tab_name, [])
        new_items = [item for item in items if str(item.get('id')) != str(item_id)]
        if len(new_items) < len(items):
            db[tab_name] = new_items
            save_fallback_db(db)
            return True
        return False
