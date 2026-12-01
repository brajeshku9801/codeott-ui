const Loading = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#031B2C]">
            <div className="text-center">

                {/* Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#13A2FD]/10 border border-[#13A2FD]/20 flex items-center justify-center">
                        <i className="ri-loader-4-line text-4xl text-[#13A2FD] animate-spin"></i>
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-bold text-white mb-2">
                    Loading...
                </h1>

                {/* Message */}
                <p className="text-gray-400 text-sm">
                    Please wait while we prepare everything for you.
                </p>

                {/* Loading dots */}
                <div className="flex justify-center gap-2 mt-6">
                    <span className="w-2 h-2 bg-[#13A2FD] rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-[#13A2FD] rounded-full animate-bounce [animation-delay:150ms]"></span>
                    <span className="w-2 h-2 bg-[#13A2FD] rounded-full animate-bounce [animation-delay:300ms]"></span>
                </div>

            </div>
        </div>
    );
};

export default Loading;