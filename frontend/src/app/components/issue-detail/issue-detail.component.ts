import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue.model';

@Component({
  selector: 'app-issue-detail',
  templateUrl: './issue-detail.component.html',
  styleUrls: ['./issue-detail.component.css']
})
export class IssueDetailComponent implements OnInit {
  issue: Issue | null = null;
  loading = true;

  constructor(
    private issueService: IssueService, 
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.getIssueDetail(+id);
    }
  }

  getIssueDetail(id: number) {
    this.issueService.getIssue(id).subscribe(
      data => {
        this.issue = data;
        this.loading = false;
      },
      error => {
        console.error('Error fetching issue:', error);
        this.loading = false;
      }
    );
  }

  editIssue() {
    if (this.issue?.id) {
      this.router.navigate(['/issues', this.issue.id, 'edit']);
    }
  }

  goBack() {
    this.router.navigate(['/issues']);
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority.toLowerCase()}`;
  }

  getStatusClass(status: string): string {
    return `status-${status.toLowerCase().replace(' ', '-')}`;
  }
}