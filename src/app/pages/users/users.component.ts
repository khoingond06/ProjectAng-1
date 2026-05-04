import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { User, UsersResponse } from '../../models/user.model';
import { UserModalComponent } from '../../components/user-modal/user-modal.component';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, UserModalComponent, ConfirmDialogComponent],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  private userService = inject(UserService);
  private router = inject(Router);

  users: User[] = [];
  currentPage = 1;
  totalPages = 1;
  loading = false;
  showModal = false;
  editingUser: User | null = null;
  modalLoading = false;
  showConfirm = false;
  deletingUser: User | null = null;

  toast = { show: false, msg: '', type: 'success' };

  ngOnInit() { this.loadUsers(1); }

  loadUsers(page: number) {
    this.loading = true;
    this.userService.getUsers(page).subscribe({
      next:  (res: UsersResponse) => {
        this.users = res.data;
        this.currentPage = res.page;
        this.totalPages = res.total_pages;
        this.loading = false;
      },
      error: () => { this.showToast('Lỗi tải dữ liệu', 'error'); this.loading = false; }
    });
  }

  openAdd() { this.editingUser = null; this.showModal = true; }

  openEdit(user: User) { this.editingUser = user; this.showModal = true; }

  onModalSubmit(form: { name: string; job: string }) {
    this.modalLoading = true;
    const req = this.editingUser
      ? this.userService.updateUser(this.editingUser.id, form)
      : this.userService.createUser(form);

    req.subscribe({
      next: (res) => {
        const msg = this.editingUser
          ? `Cập nhật thành công!`
          : `Thêm thành công! ID: ${res.id}`;
        this.showToast(msg);
        this.showModal = false;
        this.modalLoading = false;
        this.loadUsers(this.currentPage);
      },
      error: () => { this.showToast('Lỗi thực hiện', 'error'); this.modalLoading = false; }
    });
  }

  openDelete(user: User) { this.deletingUser = user; this.showConfirm = true; }

  onConfirmDelete() {
    if (!this.deletingUser) return;
    this.userService.deleteUser(this.deletingUser.id).subscribe({
      next: () => {
        this.showToast(`Đã xóa ${this.deletingUser!.first_name}`);
        this.showConfirm = false;
        this.deletingUser = null;
        this.loadUsers(this.currentPage);
      },
      error: () => this.showToast('Lỗi xóa người dùng', 'error')
    });
  }

  logout() { this.userService.logout(); this.router.navigate(['/login']); }

  changePage(dir: number) {
    const next = this.currentPage + dir;
    if (next < 1 || next > this.totalPages) return;
    this.loadUsers(next);
  }

  showToast(msg: string, type = 'success') {
    this.toast = { show: true, msg, type };
    setTimeout(() => this.toast.show = false, 2500);
  }
}