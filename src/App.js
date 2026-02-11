import FriendsList from "./components/FriendsList.js";
import FormAddFriend from "./components/FormAddFriend.js";
import Button from "./components/Button.js";
import FormSplitBill from "./components/FormSplitBill.js";
import { useState } from "react";
import { initialFriends } from "./initialFriends.js";

export default function App() {
	const [showAddFriend, setShowAddFriend] = useState(false);
	const [friends, setFriends] = useState(initialFriends);
	const [selectedFriend, setSelectedFriend] = useState(null);

	const handleShowAddFriend = () => {
		setShowAddFriend((show) => !show);
		setSelectedFriend(null);
	};

	const handleAddFriend = (newFriend) => {
		setFriends((friends) => [...friends, newFriend]);
	};

	const handleSelectFriend = (friend) => {
		setSelectedFriend((currentSelected) =>
			currentSelected?.id === friend.id ? null : friend,
		);
		setShowAddFriend(false);
	};

	const handleSplitBill = (value) => {
		setFriends((friends) =>
			friends.map((friend) =>
				friend.id === selectedFriend.id
					? { ...friend, balance: friend.balance + value }
					: friend,
			),
		);
		setSelectedFriend(null);
	};

	return (
		<div className="app">
			<div className="sidebar">
				<FriendsList
					friends={friends}
					onSelectFriend={handleSelectFriend}
					selectedFriend={selectedFriend}
				/>

				{showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}
				<Button onClick={handleShowAddFriend}>
					{showAddFriend ? "Close" : "Add friend"}
				</Button>
			</div>
			{selectedFriend && (
				<FormSplitBill friend={selectedFriend} onSplitBill={handleSplitBill} />
			)}
		</div>
	);
}
