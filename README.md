# Smart Task Analyzer
* This project is a smart task-analyzing web application that helps users decide which tasks they should work on first, based on a calculated priority score.  

* This app takes multiple tasks, applies different prioritization strategies, analyzes urgency and dependencies, and then returns a ranked list with explanations.


# Features
=> Add tasks individually or import bulk JSON  
=> Choose different prioritization strategies (Smart Balance, High Impact, Deadline First, Fastest Completion)  
=> Automated score calculation using weighted factors  
=> Dependency awareness + overdue penalties  
=> Card-style visual results with color priority indicators  
=> “Top 3 suggestions” auto-highlight  
=> Responsive UI built in HTML, CSS & JavaScript  
=> Django REST backend with scoring logic & cycle dependency detection  
=> API-based architecture suitable for future ML upgrades


# Tech Stack
Component => Technology 
| Frontend => HTML, CSS, JavaScript 
| Backend => Django REST Framework 
| Storage => In-memory (for demo) 
| Communication => Fetch (REST JSON POST) 
| Tools => VS Code, Browser based testing 


# How It Works (Algorithm Overview)
Each task is scored based on multiple factors:
- Importance (weight ~ 0.5)
- Urgency (based on due date difference)
- Estimated hours (shorter tasks rank higher when equal)
- Dependencies count (more dependencies = lower score)
- Penalty for overdue tasks

A general scoring formula looks like:
score = (importance * 0.5) + (urgency * 0.3) + (duration_factor * 0.2)(dependency_penalty)


# backend setup
cd task-analyzer/backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
runs at : http://127.0.0.1:8000/

# frontend setup
cd task-analyzer/frontend
open index.html   (or use Live Server, or python -m http.server 5500)
runs at: http://127.0.0.1:5500/


# Future Improvements:
- Visual dependency graph
- Machine learning improved scoring
- Notification reminders
