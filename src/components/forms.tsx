import type { Role } from "@prisma/client";
import { ROLE_LABEL } from "@/lib/constants";
import { createUser, updateUser, deleteUser } from "@/server/people-actions";
import { createCard, updateCard, deleteCard } from "@/server/card-actions";
import { savePost, deletePost } from "@/server/content-actions";

export function UserForm({
  actorRole,
  user,
}: {
  actorRole: Role;
  user?: { id: string; name: string; email: string; title: string; role: Role };
}) {
  const action = user ? updateUser : createUser;
  return (
    <form action={action} className="form-card card">
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" defaultValue={user?.name ?? ""} required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={user?.email ?? ""} required autoComplete="off" />
      </label>
      <label>
        Title
        <input name="title" defaultValue={user?.title ?? ""} maxLength={80} />
      </label>
      {actorRole === "ADMIN" ? (
        <label>
          Role
          <select name="role" defaultValue={user?.role ?? "USER"}>
            <option value="USER">{ROLE_LABEL.USER}</option>
            <option value="STAFF">{ROLE_LABEL.STAFF}</option>
            <option value="ADMIN">{ROLE_LABEL.ADMIN}</option>
          </select>
        </label>
      ) : (
        <p>Staff cannot edit roles. New accounts are learners.</p>
      )}
      <label>
        Password
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={user ? undefined : 8}
          required={!user}
          placeholder={user ? "Leave blank to keep the current password" : ""}
        />
      </label>
      <button className="btn" type="submit">{user ? "Save user" : "Create user"}</button>
    </form>
  );
}

export function DeleteUserForm({ userId }: { userId: string }) {
  return (
    <form action={deleteUser} className="form-card card">
      <input type="hidden" name="id" value={userId} />
      <p>Deleting removes the account. Cards and observations must be moved first.</p>
      <label className="check">
        <input type="checkbox" name="confirm" value="yes" />
        Confirm delete
      </label>
      <button className="btn btn-danger" type="submit">Delete user</button>
    </form>
  );
}

export function CardForm({
  card,
}: {
  card?: {
    id: string;
    title: string;
    toolWord: string;
    expectedWord: string;
    detail: string;
    closed: boolean;
    kitchen: boolean;
    steps: { title: string }[];
  };
}) {
  const action = card ? updateCard : createCard;
  return (
    <form action={action} className="form-card card">
      {card ? <input type="hidden" name="id" value={card.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={card?.title ?? ""} required minLength={3} maxLength={80} />
      </label>
      <label>
        Tool word
        <input name="toolWord" defaultValue={card?.toolWord ?? ""} required pattern="[A-Za-z]{2,24}" />
      </label>
      <label>
        Expected word
        <input name="expectedWord" defaultValue={card?.expectedWord ?? ""} required pattern="[A-Za-z]{2,24}" />
      </label>
      <label>
        Detail
        <textarea name="detail" maxLength={500} defaultValue={card?.detail ?? ""} />
      </label>
      <label>
        Ordered steps, one per line
        <textarea name="steps" required defaultValue={card ? card.steps.map((step) => step.title).join("\n") : ""} />
      </label>
      {card ? (
        <label className="check">
          <input type="checkbox" name="closed" value="on" defaultChecked={card.closed} />
          Closed — no new observations
        </label>
      ) : null}
      <button className="btn" type="submit">{card ? "Save card" : "Store card"}</button>
      {card?.kitchen ? <p className="muted">The kitchen card stays on this desk and cannot be deleted.</p> : null}
    </form>
  );
}

export function DeleteCardForm({ cardId }: { cardId: string }) {
  return (
    <form action={deleteCard} className="form-card card">
      <input type="hidden" name="id" value={cardId} />
      <p>Deleting removes the steps, observations, and filings on this card.</p>
      <label className="check">
        <input type="checkbox" name="confirm" value="yes" />
        Confirm delete
      </label>
      <button className="btn btn-danger" type="submit">Delete card</button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; body: string; published: boolean };
}) {
  return (
    <form action={savePost} className="form-card card">
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title ?? ""} required minLength={4} maxLength={120} />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug ?? ""} placeholder="Leave blank to build it from the title" />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" required minLength={12} maxLength={220} defaultValue={post?.excerpt ?? ""} />
      </label>
      <label>
        Body
        <textarea className="tall" name="body" required minLength={40} defaultValue={post?.body ?? ""} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" value="on" defaultChecked={post?.published ?? false} />
        Published
      </label>
      <button className="btn" type="submit">Save post</button>
    </form>
  );
}

export function DeletePostForm({ postId }: { postId: string }) {
  return (
    <form action={deletePost} className="form-card card">
      <input type="hidden" name="id" value={postId} />
      <label className="check">
        <input type="checkbox" name="confirm" value="yes" />
        Confirm delete
      </label>
      <button className="btn btn-danger" type="submit">Delete post</button>
    </form>
  );
}
