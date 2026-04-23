export default function Register() {
  return (
    <section>
      <h2>Student Registration</h2>
      <form className="form-grid">
        <label>
          Full Name
          <input type="text" placeholder="Enter full name" />
        </label>
        <label>
          Email
          <input type="email" placeholder="Enter email" />
        </label>
        <label>
          Department
          <input type="text" placeholder="Enter department" />
        </label>
        <label>
          Password
          <input type="password" placeholder="Create password" />
        </label>
        <button type="submit">Register</button>
      </form>
    </section>
  );
}
