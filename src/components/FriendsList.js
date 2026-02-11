import Friend from "./Friend";

export default function FriendsList({
	friends,
	onSelectFriend,
	selectedFriend,
}) {
	return (
		<ul>
			{friends.map((friend) => (
				<Friend
					selectedFriend={selectedFriend}
					onSelectFriend={onSelectFriend}
					key={friend.id}
					friend={friend}
				/>
			))}
		</ul>
	);
}
