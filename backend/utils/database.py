import sys
import os
from datetime import datetime
from typing import List, Optional, Dict, Any

class Issue:
    def __init__(self, title: str, description: str = "", status: str = "Open", 
                 priority: str = "Medium", assignee: str = "", id: Optional[int] = None):
        self.id = id
        self.title = title
        self.description = description
        self.status = status
        self.priority = priority
        self.assignee = assignee
        self.created_at = datetime.utcnow().isoformat()
        self.updated_at = datetime.utcnow().isoformat()
    
    def to_dict(self) -> Dict[str, Any]:
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'status': self.status,
            'priority': self.priority,
            'assignee': self.assignee,
            'createdAt': self.created_at,
            'updatedAt': self.updated_at
        }
    
    def update(self, **kwargs):
        for key, value in kwargs.items():
            if hasattr(self, key) and key not in ['id', 'created_at']:
                setattr(self, key, value)
        self.updated_at = datetime.utcnow().isoformat()

class InMemoryDatabase:
    def __init__(self):
        self.issues: List[Issue] = []
        self.next_id = 1
        self._seed_data()
    
    def _seed_data(self):
        sample_issues = [
            Issue("Login page not loading", "Users cannot access the login page", "Open", "High", "John Doe"),
            Issue("Add dark mode", "Implement dark theme for better UX", "In Progress", "Medium", "Jane Smith"),
            Issue("Fix mobile responsiveness", "App not working properly on mobile", "Closed", "Low", "Bob Johnson"),
            Issue("Database optimization", "Slow query performance", "Open", "High", "Alice Brown"),
            Issue("Update documentation", "API docs need updating", "Open", "Low", "Charlie Wilson")
        ]
        
        for issue in sample_issues:
            issue.id = self.next_id
            self.issues.append(issue)
            self.next_id += 1
    
    def get_all_issues(self) -> List[Issue]:
        return self.issues
    
    def get_issue_by_id(self, issue_id: int) -> Optional[Issue]:
        return next((issue for issue in self.issues if issue.id == issue_id), None)
    
    def create_issue(self, issue: Issue) -> Issue:
        issue.id = self.next_id
        self.issues.append(issue)
        self.next_id += 1
        return issue
    
    def update_issue(self, issue_id: int, **kwargs) -> Optional[Issue]:
        issue = self.get_issue_by_id(issue_id)
        if issue:
            issue.update(**kwargs)
            return issue
        return None

db = InMemoryDatabase()