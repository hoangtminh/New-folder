"use client";

import { StreamVideo, StreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";
import { useAuth } from "./use-auth";
import { tokenProvider } from "@/lib/generate-token";
import Loader from "@/components/study-room/Loader";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;

export const StreamVideoProvider = ({ children }) => {
	const [videoClient, setVideoClient] = useState();
	const { user, isLoaded } = useAuth();
	const [call, setCall] = useState();

	useEffect(() => {
		console.log("Creating Stream Video");
		if (!user) return;
		if (!apiKey) throw new Error("Stream API key missing");

		const client = new StreamVideoClient({
			apiKey,
			user: {
				id: user.id,
				name: user.name,
				image: user.avatarUrl || "",
			},
			tokenProvider: () => {
				return tokenProvider(user);
			},
		});

		setVideoClient(client);
	}, [user]);

	if (!videoClient) return <Loader />;

	return <StreamVideo client={videoClient}>{children}</StreamVideo>;
};

export default StreamVideoProvider;
