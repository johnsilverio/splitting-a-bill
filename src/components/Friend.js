import Button from "./Button";

export default function Friend({ friend, onSelectFriend, selectedFriend }) {
	const { id, name, image, balance } = friend;

	const isSelected = selectedFriend?.id === id;

	return (
		<li className={isSelected ? "selected" : ""}>
			<img src={image} alt={`A ${friend.name} profile photo.`} />
			<h3>{friend.name}</h3>
			{balance < 0 && (
				<p className="red">
					You owe {name} {Math.abs(balance)}€
				</p>
			)}
			{balance > 0 && (
				<p className="green">
					{name} owes you {Math.abs(balance)}€
				</p>
			)}
			{balance === 0 && <p>You and {name} are even</p>}
			<Button onClick={() => onSelectFriend(friend)}>
				{isSelected ? "Close" : "Select"}
			</Button>
		</li>
	);
}
