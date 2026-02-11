import { useState } from "react";
import Button from "./Button";

export default function FormSplitBill({ friend, onSplitBill }) {
	const [bill, setBill] = useState("");
	const [paidByUser, setPaidByUser] = useState("");
	const paidByFriend = bill ? bill - paidByUser : "";
	const [whoIsPaying, setWhoIsPaying] = useState("user");

	const handleExpenseInput = (e) => {
		setPaidByUser(+e.target.value > bill ? paidByUser : +e.target.value);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!bill || !paidByUser) return;
		onSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByUser);
	};

	return (
		<form className="form-split-bill" onSubmit={handleSubmit}>
			<h2>Split a bill with {friend.name}</h2>

			<label>💰Bill value</label>
			<input
				type="number"
				value={bill}
				onChange={(e) => setBill(+e.target.value)}
			/>

			<label>🧍Your expense</label>
			<input type="number" value={paidByUser} onChange={handleExpenseInput} />

			<label>🧑‍🤝‍👩{friend.name}'s expense</label>
			<input type="number" disabled value={paidByFriend} />

			<label>🤑 Who is paying the bill?</label>
			<select
				value={whoIsPaying}
				onChange={(e) => setWhoIsPaying(e.target.value)}
			>
				<option value="user">You</option>
				<option value="friend">{friend.name}</option>
			</select>

			<Button>Split Bill</Button>
		</form>
	);
}
