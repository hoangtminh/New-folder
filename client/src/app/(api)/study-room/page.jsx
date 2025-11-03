"use client";

import { Suspense, useState } from "react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
	Users,
	Search,
	Lock,
	Globe,
	Settings,
	Crown,
	Clock,
	BookOpen,
} from "lucide-react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { RealTimeChat } from "@/components/chat/chat";
import RoomCard from "@/components/study-room/hall/room-card";
import RoomStats from "@/components/study-room/hall/stats";
import RoomList from "@/components/study-room/hall/room-list";

export default function StudyRoomsPage() {
	const [activeRoom, setActiveRoom] = useState(null);
	const [isJoinDialogOpen, setIsJoinDialogOpen] = useState(false);
	const [selectedRoom, setSelectedRoom] = useState(null);

	return (
		<div className="container mx-auto max-w-7xl">
			<div className="mb-6">
				<h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
					Phòng học tập
				</h1>
				<p className="text-muted-foreground mt-2">
					Tham gia hoặc tạo phòng học để cùng nhau học tập và chia sẻ
					kiến thức
				</p>
			</div>

			{!activeRoom ? (
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Room List */}
					<RoomList />

					{/* Quick Stats */}
					{/* <RoomStats /> */}
				</div>
			) : (
				<div>
					{/* Sidebar */}
					<div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-4">
						{/* Real-time Chat */}
						<RealTimeChat
							roomId={activeRoom.id}
							className="h-full"
						/>
					</div>
				</div>
			)}

			{/* Join Private Room Dialog */}
			<Dialog open={isJoinDialogOpen} onOpenChange={setIsJoinDialogOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Tham gia phòng riêng tư</DialogTitle>
						<DialogDescription>
							Phòng "{selectedRoom?.name}" yêu cầu mật khẩu để
							tham gia
						</DialogDescription>
					</DialogHeader>
				</DialogContent>
			</Dialog>
		</div>
	);
}
