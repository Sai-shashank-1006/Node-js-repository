export default function Login() {
  return (
    <section>
      <h2>Student Login</h2>
      <form className="form-grid">
        <label>
          Email
          <input type="email" placeholder="student@example.com" />
        </label>
        <label>
          Password
          <input type="password" placeholder="Enter password" />
        </label>
        <button type="submit">Login</button>
      </form>
    </section>
  );
}
