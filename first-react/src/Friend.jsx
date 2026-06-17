import { use } from "react";

export default function Friend({friendPromise}) {
    const friend = use (friendPromise);
    return (
        <div className="card">
            <h3>Friend Name : {friend.name}</h3>
            <h3>Friend Age : {friend.age}</h3>
        </div>
    )
}