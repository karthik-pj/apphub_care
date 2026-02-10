import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Users,
  Shield,
  User,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";
import careflowLogo from "@assets/CF_Logo_schattiert_1770731931411.png";
import { t, getLang, setLang as persistLang, langLabels } from "@/lib/i18n";

interface UserRecord {
  id: string;
  username: string;
  displayName: string | null;
  role: string;
  status: string;
  createdAt: string;
  lastLoginAt: string | null;
}

export default function AdminUsersPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserRecord | null>(null);

  const [createForm, setCreateForm] = useState({
    username: "",
    password: "",
    displayName: "",
    role: "user",
    status: "active",
  });

  const [editForm, setEditForm] = useState({
    displayName: "",
    role: "user",
    status: "active",
  });

  const usersQuery = useQuery<UserRecord[]>({
    queryKey: ["/api/admin/users"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/admin/users", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "User created" });
      setCreateOpen(false);
      setCreateForm({ username: "", password: "", displayName: "", role: "user", status: "active" });
    },
    onError: (error: Error) => {
      toast({ title: "Error creating user", description: error.message, variant: "destructive" });
    },
  });

  const editMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await apiRequest("PATCH", `/api/admin/users/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "User updated" });
      setEditOpen(false);
      setSelectedUser(null);
    },
    onError: (error: Error) => {
      toast({ title: "Error updating user", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/users/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "User deleted" });
      setDeleteOpen(false);
      setSelectedUser(null);
    },
    onError: (error: Error) => {
      toast({ title: "Error deleting user", description: error.message, variant: "destructive" });
    },
  });

  function handleCreateSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();
    if (!createForm.username || !createForm.password) {
      toast({ title: "Email and password are required", variant: "destructive" });
      return;
    }
    createMutation.mutate(createForm);
  }

  function handleEditSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();
    if (!selectedUser) return;
    editMutation.mutate({ id: selectedUser.id, data: editForm });
  }

  function openEditDialog(user: UserRecord) {
    setSelectedUser(user);
    setEditForm({
      displayName: user.displayName || "",
      role: user.role,
      status: user.status,
    });
    setEditOpen(true);
  }

  function openDeleteDialog(user: UserRecord) {
    setSelectedUser(user);
    setDeleteOpen(true);
  }

  function formatDate(dateStr: string | null) {
    if (!dateStr) return "—";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  if (usersQuery.isLoading) {
    return (
      <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f0f4f8 0%, #dce8f5 100%)" }}>
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-md" />
              <Skeleton className="h-6 w-40" />
            </div>
            <Skeleton className="h-9 w-32" />
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-4">
          <Skeleton className="h-10 w-64" />
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full rounded-xl" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  const users = usersQuery.data || [];

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f0f4f8 0%, #dce8f5 100%)" }}>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div
              className="h-9 rounded-md flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}
            >
              <img src={careflowLogo} alt="CareFlow" className="h-7 w-auto px-2" />
            </div>
            <span
              className="font-serif text-xl font-bold hidden sm:inline"
              style={{ color: "#2e5cbf", fontFamily: '"AA Stetica Medium", sans-serif' }}
              data-testid="text-admin-brand"
            >
              CareFlow Systems
            </span>
          </div>
          <Link href="/dashboard" data-testid="link-back-dashboard">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-md flex items-center justify-center text-white"
              style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}
            >
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h1
                className="text-2xl font-bold"
                style={{ color: "#1a2332", fontFamily: '"AA Stetica Medium", sans-serif' }}
                data-testid="text-page-title"
              >
                User Management
              </h1>
              <p className="text-sm text-muted-foreground" data-testid="text-user-count">
                {users.length} user{users.length !== 1 ? "s" : ""} total
              </p>
            </div>
          </div>
          <Button
            onClick={() => setCreateOpen(true)}
            style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}
            className="text-white"
            data-testid="button-create-user"
          >
            <Plus className="w-4 h-4 mr-1" />
            Create User
          </Button>
        </div>

        <div className="space-y-3" data-testid="user-list">
          {users.length === 0 ? (
            <Card className="border-0 shadow-md bg-white">
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground" data-testid="text-no-users">No users found. Create a new user to get started.</p>
              </CardContent>
            </Card>
          ) : (
            users.map((user) => (
              <Card
                key={user.id}
                className="border-0 shadow-md bg-white overflow-visible"
                data-testid={`card-user-${user.id}`}
              >
                <CardContent className="p-4 md:p-5">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
                        style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}
                        data-testid={`avatar-user-${user.id}`}
                      >
                        {(user.displayName || user.username)
                          .split(/[@.\s]/)
                          .filter(Boolean)
                          .map((p) => p[0]?.toUpperCase())
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Link
                            href={`/admin/users/${user.id}`}
                            className="font-semibold text-sm truncate"
                            style={{ color: "#1a2332" }}
                            data-testid={`link-user-detail-${user.id}`}
                          >
                            {user.displayName || user.username}
                          </Link>
                          <Badge
                            variant={user.role === "admin" ? "default" : "secondary"}
                            className="no-default-hover-elevate"
                            data-testid={`badge-role-${user.id}`}
                          >
                            {user.role === "admin" ? (
                              <Shield className="w-3 h-3 mr-1" />
                            ) : (
                              <User className="w-3 h-3 mr-1" />
                            )}
                            {user.role}
                          </Badge>
                          <Badge
                            variant={user.status === "active" ? "outline" : "destructive"}
                            className="no-default-hover-elevate"
                            data-testid={`badge-status-${user.id}`}
                          >
                            {user.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground truncate" data-testid={`text-email-${user.id}`}>
                          {user.username}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="hidden md:flex flex-col text-right text-xs text-muted-foreground">
                        <span data-testid={`text-created-${user.id}`}>Created: {formatDate(user.createdAt)}</span>
                        <span data-testid={`text-last-login-${user.id}`}>Last login: {formatDate(user.lastLoginAt)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Link href={`/admin/users/${user.id}`}>
                          <Button size="icon" variant="ghost" data-testid={`button-view-${user.id}`}>
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => openEditDialog(user)}
                          data-testid={`button-edit-${user.id}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => openDeleteDialog(user)}
                          data-testid={`button-delete-${user.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent data-testid="dialog-create-user">
          <DialogHeader>
            <DialogTitle
              style={{ fontFamily: '"AA Stetica Medium", sans-serif' }}
              data-testid="text-create-dialog-title"
            >
              Create New User
            </DialogTitle>
            <DialogDescription>Add a new user to the CareFlow platform.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email (Username)</label>
              <Input
                type="email"
                placeholder="user@hospital.com"
                value={createForm.username}
                onChange={(e) => setCreateForm({ ...createForm, username: e.target.value })}
                data-testid="input-create-email"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <Input
                type="password"
                placeholder="Enter password"
                value={createForm.password}
                onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                data-testid="input-create-password"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Display Name</label>
              <Input
                placeholder="Full name"
                value={createForm.displayName}
                onChange={(e) => setCreateForm({ ...createForm, displayName: e.target.value })}
                data-testid="input-create-displayname"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Role</label>
              <Select
                value={createForm.role}
                onValueChange={(v) => setCreateForm({ ...createForm, role: v })}
              >
                <SelectTrigger data-testid="select-create-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select
                value={createForm.status}
                onValueChange={(v) => setCreateForm({ ...createForm, status: v })}
              >
                <SelectTrigger data-testid="select-create-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
                data-testid="button-cancel-create"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending}
                style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}
                className="text-white"
                data-testid="button-submit-create"
              >
                {createMutation.isPending ? "Creating..." : "Create User"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent data-testid="dialog-edit-user">
          <DialogHeader>
            <DialogTitle
              style={{ fontFamily: '"AA Stetica Medium", sans-serif' }}
              data-testid="text-edit-dialog-title"
            >
              Edit User
            </DialogTitle>
            <DialogDescription>
              Update details for {selectedUser?.displayName || selectedUser?.username}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Display Name</label>
              <Input
                placeholder="Full name"
                value={editForm.displayName}
                onChange={(e) => setEditForm({ ...editForm, displayName: e.target.value })}
                data-testid="input-edit-displayname"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Role</label>
              <Select
                value={editForm.role}
                onValueChange={(v) => setEditForm({ ...editForm, role: v })}
              >
                <SelectTrigger data-testid="select-edit-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select
                value={editForm.status}
                onValueChange={(v) => setEditForm({ ...editForm, status: v })}
              >
                <SelectTrigger data-testid="select-edit-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditOpen(false)}
                data-testid="button-cancel-edit"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={editMutation.isPending}
                style={{ background: "linear-gradient(135deg, #2e5cbf, #008ed3)" }}
                className="text-white"
                data-testid="button-submit-edit"
              >
                {editMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent data-testid="dialog-delete-user">
          <DialogHeader>
            <DialogTitle data-testid="text-delete-dialog-title">Delete User</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete{" "}
              <strong>{selectedUser?.displayName || selectedUser?.username}</strong>? This action
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteOpen(false)}
              data-testid="button-cancel-delete"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => selectedUser && deleteMutation.mutate(selectedUser.id)}
              disabled={deleteMutation.isPending}
              data-testid="button-confirm-delete"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete User"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
