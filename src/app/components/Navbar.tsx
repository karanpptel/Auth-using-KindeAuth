import Image from "next/image";
import { getKindeServerSession, RegisterLink, LoginLink, LogoutLink } from "@kinde-oss/kinde-auth-nextjs/server";
import { KindeUser } from "@kinde-oss/kinde-auth-nextjs/types";

export default async function Navbar() {
    const { isAuthenticated, getUser } = getKindeServerSession();
    const user: KindeUser | null = await getUser();
    
    // Only log in development
    if (process.env.NODE_ENV === 'development') {
       // console.log("User: ", user);
    }

    // Helper function to get user initials safely
    const getUserInitials = (user: KindeUser | null): string => {
        if (!user) return "U";
        const firstName = user.given_name?.[0]?.toUpperCase() || "";
        const lastName = user.family_name?.[0]?.toUpperCase() || "";
        return firstName + lastName || "U";
    };

    // Helper function to get full name
    const getFullName = (user: KindeUser | null): string => {
        if (!user) return "User";
        const firstName = user.given_name || "";
        const lastName = user.family_name || "";
        return `${firstName} ${lastName}`.trim() || "User";
    };

    return (
        <nav className="flex justify-between items-center py-6 font-bold w-4/5 bg-white rounded-lg shadow-lg mx-auto border border-gray-100">
            <div className="flex items-center">
                <h1 className="text-3xl  bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    kindeAuth
                </h1>
            </div>

            <div className="flex items-center gap-4">

                {!isAuthenticated() ? (
                    <div className="flex items-center gap-3">
                        <LoginLink className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg">
                            Sign in
                        </LoginLink>
                        <RegisterLink className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg">
                            Sign up
                        </RegisterLink>
                    </div>
                ) : (
                    <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-3 border border-gray-200">

                        {/* User Avatar */}
                        <div className="relative">
                            {user?.picture ? (
                                <div className="relative">
                                    <Image
                                        src={user.picture}
                                        width={50}
                                        height={50}
                                        alt={`${getFullName(user)} profile picture`}
                                        className="rounded-full border-2 border-white shadow-md"
                                    />
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                                </div>
                            ) : (
                               <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-md border-2 border-white">
                                    {getUserInitials(user)}
                                </div>
                            )}
                        </div>

                        {/* User Info */}
                        <div className="flex flex-col">
                            <div className="flex flex-col">
                                <p className="text-sm font-semibold text-gray-800 leading-tight">
                                    {getFullName(user)}
                                </p>
                                {user?.email && (
                                    <p className="text-xs text-gray-500 leading-tight">
                                        {user.email}
                                    </p>
                                )}
                            </div>
                            
                            {/* User Details */}
                            <div className="flex gap-2 mt-1">
                                {user?.given_name && (
                                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                        {user.given_name}
                                    </span>
                                )}
                                {user?.family_name && (
                                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                                        {user.family_name}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Logout Button */}
                        <div className="ml-2">
                            <LogoutLink className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-md hover:shadow-lg text-sm font-medium">
                                Sign out
                            </LogoutLink>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
