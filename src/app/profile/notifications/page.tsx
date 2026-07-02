"use client";
import ProfileEmptyState from "@/components/profile/ProfileEmptyState";
import ProfilePageShell from "@/components/profile/ProfilePageShell";
import { useState } from "react";

export default function NotificationPage() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [notificationLoading, setNotificationLoading] = useState(false);
    return (
        <ProfilePageShell
            title="Notifications"
            description=""

        >
            {
                notificationLoading ?
                    (<NotificationPage />) : (
                        notifications.length > 0 ? (
                            <div className="space-y-4">
                                {notifications.map((notification, index) => (
                                    <div key={index} className="p-4 bg-white rounded shadow">
                                        <h3 className="font-bold">{notification.subject}</h3>
                                        <p>{notification.description}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <ProfileEmptyState
                                      imageSrc="/images/no-notification.svg"
                                      imageAlt="No notifications found"
                                      title="No Notifications."
                                      description="You do not have any notifications at the moment."
                                      actionLabel=""
                                      actionHref=""
                                    />
                        )
                    )
            }


            <div>



            </div>

        </ProfilePageShell>
    );
}