# backend/tasks/tests.py
from django.test import TestCase
from datetime import date, timedelta
from .scoring import compute_urgency, compute_effort_score, score_task, detect_cycles, parse_date

class ScoringUnitTests(TestCase):
    def test_urgency_mapping(self):
        today = date.today()
        assert compute_urgency(today) == 10.0  or compute_urgency(today) == 10.0  # due today -> 10 or close

    def test_effort_score(self):
        assert compute_effort_score(2) == 8.0
        assert compute_effort_score(15) == 0.0

    def test_score_ordering_and_past_due(self):
        t1 = {"id":1, "title":"A", "due_date": str(date.today()), "estimated_hours": 2, "importance": 8, "dependencies": []}
        t2 = {"id":2, "title":"B", "due_date": str(date.today() + timedelta(days=10)), "estimated_hours": 8, "importance": 6, "dependencies": []}
        s1 = score_task(t1)
        s2 = score_task(t2)
        self.assertTrue(s1 >= s2)

    def test_cycle_detection(self):
        tasks = [
            {"id":1, "dependencies":[2]},
            {"id":2, "dependencies":[3]},
            {"id":3, "dependencies":[1]},
        ]
        self.assertTrue(detect_cycles(tasks))
        tasks2 = [
            {"id":1, "dependencies":[2]},
            {"id":2, "dependencies":[]},
        ]
        self.assertFalse(detect_cycles(tasks2))
