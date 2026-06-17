import { use } from "react";

export default function User({fetchUser}) {

  const users = use(fetchUser);

  console.log(users);

  return (
    <div className="card">
      <h3>User :{users.length}</h3>
    </div>
  )
}