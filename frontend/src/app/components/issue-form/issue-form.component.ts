import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue.model';

@Component({
  selector: 'app-issue-form',
  templateUrl: './issue-form.component.html',
  styleUrls: ['./issue-form.component.css']
})
export class IssueFormComponent implements OnInit {
  issueForm: FormGroup;
  isEditMode = false;
  issueId: number | null = null;
  loading = false;

  statusOptions = ['Open', 'In Progress', 'Closed'];
  priorityOptions = ['Low', 'Medium', 'High'];

  constructor(
    private fb: FormBuilder,
    private issueService: IssueService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.issueForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      status: ['Open', Validators.required],
      priority: ['Medium', Validators.required],
      assignee: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEditMode = true;
      this.issueId = +id;
      this.loadIssue(this.issueId);
    }
  }

  loadIssue(id: number): void {
    this.loading = true;
    this.issueService.getIssue(id).subscribe(
      (issue: Issue) => {
        this.issueForm.patchValue({
          title: issue.title,
          description: issue.description,
          status: issue.status,
          priority: issue.priority,
          assignee: issue.assignee
        });
        this.loading = false;
      },
      error => {
        console.error('Error loading issue:', error);
        this.loading = false;
      }
    );
  }

  onSubmit(): void {
    if (this.issueForm.valid) {
      this.loading = true;
      const issueData = this.issueForm.value;

      if (this.isEditMode && this.issueId) {
        this.issueService.updateIssue(this.issueId, issueData).subscribe(
          () => {
            console.log('Issue updated successfully');
            this.router.navigate(['/issues']);
            this.loading = false;
          },
          error => {
            console.error('Error updating issue:', error);
            this.loading = false;
          }
        );
      } else {
        this.issueService.createIssue(issueData).subscribe(
          () => {
            console.log('Issue created successfully');
            this.router.navigate(['/issues']);
            this.loading = false;
          },
          error => {
            console.error('Error creating issue:', error);
            this.loading = false;
          }
        );
      }
    }
  }

  goBack(): void {
    this.router.navigate(['/issues']);
  }
}