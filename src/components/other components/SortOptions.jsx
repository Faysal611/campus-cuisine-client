import { FaThumbsUp, FaStar } from 'react-icons/fa';

const SortOptions = ({handleSortClick, activeSort}) => {

    return (
        <div className="flex gap-4 justify-end">
            <div
                onClick={() => handleSortClick('like')}
                className={`flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg border
          ${activeSort === 'like' ? 'bg-[#034f1c] text-white' : 'bg-gray-100 text-[#034f1c]'}
        `}
            >
                <FaThumbsUp />
                <span>Sort by Like</span>
            </div>

            <div
                onClick={() => handleSortClick('rating')}
                className={`flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg border
          ${activeSort === 'rating' ? 'bg-[#034f1c] text-white' : 'bg-gray-100 text-[#034f1c]'}
        `}
            >
                <FaStar />
                <span>Sort by Rating</span>
            </div>
        </div>
    );
};

export default SortOptions;
