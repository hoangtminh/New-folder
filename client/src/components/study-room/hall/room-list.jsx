import { useAuth } from "@/hooks/use-auth";
import { useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useRouter } from "next/navigation";
import React, { Suspense, useState } from "react";
import CreateRoom from "./create-room";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const RoomList = () => {
	const router = useRouter();
	const [roomState, setRoomState] = useState();
	const { user } = useAuth();
	const client = useStreamVideoClient();
	const [values, setValues] = useState({
		dateTime: new Date(),
		description: "",
		link: "",
	});

	const [callDetails, setCallDetails] = useState();
	const [searchQuery, setSearchQuery] = useState("");

	const createRoom = async () => {
		if (!client || !user) return;

		try {
			const id = crypto.randomUUID();
			const call = client.call("default", id);

			if (!call) throw new Error("Failed to create call");

			const startAt =
				values.dateTime.toISOString() ||
				new Date(Date.now()).toISOString();
			const description = values.description || "Instant Room";

			await call.getOrCreate({
				data: {
					starts_at: startAt,
					custom: {
						description,
					},
				},
			});

			setCallDetails(call);

			if (!values.description) {
				router.push(`/study-room/room/${call.id}`);
			}
			toast.success("Room created");
		} catch (error) {
			console.log(error);
			toast.error("Failed to create room");
		}
	};

	return (
		<div className="lg:col-span-2">
			<div className="flex items-center justify-between mb-4">
				<CreateRoom createRoom={createRoom} />
			</div>

			<div className="mb-4">
				<div className="relative">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
					<Input
						placeholder="Tìm kiếm phòng học..."
						className="pl-10"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
					/>
				</div>
			</div>

			<div className="grid gap-4"></div>
		</div>
	);
};

export default RoomList;
