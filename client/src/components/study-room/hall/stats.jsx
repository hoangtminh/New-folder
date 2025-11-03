import React from "react";

const RoomStats = () => {
	return (
		<div className="space-y-4">
			<Card
				className={`bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200`}
			>
				<CardHeader>
					<CardTitle className="text-lg text-orange-600">
						Thống kê nhanh
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="flex items-center justify-between">
						<span className="text-sm text-orange-700">
							Phòng đang hoạt động
						</span>
						<Badge className={`bg-orange-400`}>
							{publicRooms.length + myRooms.length}
						</Badge>
					</div>
					<div className="flex items-center justify-between">
						<span className="text-sm text-orange-700">
							Tổng người tham gia
						</span>
						<Badge className={`bg-orange-400`}>
							{publicRooms.reduce(
								(sum, room) => sum + room.participants,
								0
							)}
						</Badge>
					</div>
					<div className="flex items-center justify-between">
						<span className="text-sm text-orange-700">
							Phòng của tôi
						</span>
						<Badge className={`bg-orange-400`}>
							{myRooms.length}
						</Badge>
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

export default RoomStats;
