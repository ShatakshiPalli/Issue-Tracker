import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { Issue, IssueResponse } from '../../models/issue.model';

@Component({
  selector: 'app-issue-list',
  templateUrl: './issue-list.component.html',
  styleUrls: ['./issue-list.component.css']
})
export class IssueListComponent implements OnInit {
  issues: Issue[] = [];
  totalItems = 0;
  totalPages = 0;
  currentPage = 1;
  pageSize = 10;
  
  searchTerm = '';
  statusFilter = '';
  priorityFilter = '';
  assigneeFilter = '';
  sortBy = 'id';
  sortOrder = 'asc';

  statusOptions = ['Open', 'In Progress', 'Closed'];
  priorityOptions = ['Low', 'Medium', 'High'];

  constructor(
    private issueService: IssueService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadIssues();
  }

  loadIssues(): void {
    const params = {
      page: this.currentPage,
      pageSize: this.pageSize,
      search: this.searchTerm,
      status: this.statusFilter,
      priority: this.priorityFilter,
      assignee: this.assigneeFilter,
      sortBy: this.sortBy,
      sortOrder: this.sortOrder
    };

    this.issueService.getIssues(params).subscribe(
      (response: IssueResponse) => {
        this.issues = response.issues;
        this.totalItems = response.totalItems;
        this.totalPages = response.totalPages;
        this.currentPage = response.currentPage;
      },
      error => {
        console.error('Error loading issues:', error);
      }
    );
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadIssues();
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.loadIssues();
  }

  onSort(column: string): void {
    if (this.sortBy === column) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column;
      this.sortOrder = 'asc';
    }
    this.loadIssues();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadIssues();
  }

  viewIssue(issue: Issue): void {
    this.router.navigate(['/issues', issue.id]);
  }

  editIssue(event: Event, issue: Issue): void {
    event.stopPropagation();
    this.router.navigate(['/issues', issue.id, 'edit']);
  }

  createIssue(): void {
    this.router.navigate(['/issues/new']);
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority.toLowerCase()}`;
  }

  getStatusClass(status: string): string {
    return `status-${status.toLowerCase().replace(' ', '-')}`;
  }
}