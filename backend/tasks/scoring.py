from datetime import date

def calculate_score(task):
    days_left = 30
    if task.due_date:
        try:
            days_left = (date.fromisoformat(task.due_date) - date.today()).days
        except:
            days_left = 30

    score = (task.importance * 2) + (10 - min(days_left, 10)) + (task.estimated_hours * 0.5) - (len(task.dependencies) * 1.5)
    return round(max(score, 0), 1)

def score_tasks(task_list):
    results = []
    for t in task_list:
        results.append({
            "title": t.title,
            "due_date": t.due_date,
            "estimated_hours": t.estimated_hours,
            "importance": t.importance,
            "dependencies": t.dependencies,
            "score": calculate_score(t),
            "explanation": f"Importance: {t.importance}/10; Due in {t.due_date}; Estimated hours: {t.estimated_hours}; Blocks {len(t.dependencies)} task(s)"
        })
    return sorted(results, key=lambda x: x["score"], reverse=True)
