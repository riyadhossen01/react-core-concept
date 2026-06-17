export default function Friend({ friend }) {

    const { name, email, username, phone, company } = friend;
    return (
        <div className="card">
            <h3 className="card">Name: {name}</h3>
            <p>Email: {email}</p>
            <p>Username: {username}</p>
            <p>Phone: {phone}</p>
            <p>Company: {company.name}</p>
        </div>
    )
}