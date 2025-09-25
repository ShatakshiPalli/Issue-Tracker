from flask import Blueprint, request, jsonify
import math
from utils.database import db, Issue

issues_bp = Blueprint('issues', __name__)

@issues_bp.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok"})

@issues_bp.route('/issues', methods=['GET'])
def get_issues():
    issues = db.get_all_issues()
    
    # Search by title
    search = request.args.get('search', '').lower()
    if search:
        issues = [issue for issue in issues if search in issue.title.lower()]
    
    # Filter by status
    status = request.args.get('status')
    if status:
        issues = [issue for issue in issues if issue.status == status]
    
    # Filter by priority
    priority = request.args.get('priority')
    if priority:
        issues = [issue for issue in issues if issue.priority == priority]
    
    # Filter by assignee
    assignee = request.args.get('assignee')
    if assignee:
        issues = [issue for issue in issues if issue.assignee and assignee.lower() in issue.assignee.lower()]
    
    # Sort
    sort_by = request.args.get('sortBy', 'id')
    sort_order = request.args.get('sortOrder', 'asc')
    reverse = sort_order == 'desc'
    
    # Map frontend sort fields to backend fields
    sort_mapping = {
        'updated_at': 'updated_at',
        'updatedAt': 'updated_at'
    }
    actual_sort_field = sort_mapping.get(sort_by, sort_by)
    
    if hasattr(Issue(''), actual_sort_field):
        issues.sort(key=lambda x: getattr(x, actual_sort_field) or '', reverse=reverse)
    
    # Pagination
    page = int(request.args.get('page', 1))
    page_size = int(request.args.get('pageSize', 10))
    
    total_issues = len(issues)
    total_pages = math.ceil(total_issues / page_size) if total_issues > 0 else 1
    
    start_idx = (page - 1) * page_size
    end_idx = start_idx + page_size
    paginated_issues = issues[start_idx:end_idx]
    
    return jsonify({
        'issues': [issue.to_dict() for issue in paginated_issues],
        'totalItems': total_issues,
        'totalPages': total_pages,
        'currentPage': page,
        'pageSize': page_size
    })

@issues_bp.route('/issues/<int:issue_id>', methods=['GET'])
def get_issue(issue_id):
    issue = db.get_issue_by_id(issue_id)
    if issue:
        return jsonify(issue.to_dict())
    return jsonify({'error': 'Issue not found'}), 404

@issues_bp.route('/issues', methods=['POST'])
def create_issue():
    data = request.get_json()
    
    if not data or not data.get('title'):
        return jsonify({'error': 'Title is required'}), 400
    
    issue = Issue(
        title=data['title'],
        description=data.get('description', ''),
        status=data.get('status', 'Open'),
        priority=data.get('priority', 'Medium'),
        assignee=data.get('assignee', '')
    )
    
    created_issue = db.create_issue(issue)
    return jsonify(created_issue.to_dict()), 201

@issues_bp.route('/issues/<int:issue_id>', methods=['PUT'])
def update_issue(issue_id):
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    updated_issue = db.update_issue(issue_id, **data)
    if updated_issue:
        return jsonify(updated_issue.to_dict())
    return jsonify({'error': 'Issue not found'}), 404