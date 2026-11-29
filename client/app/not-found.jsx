import Link from "next/link";
import Image from 'next/image';
import logoimg from "../public/404_image2.webp"
import homeIcon from "../public/home.png"

export default function NotFound() {
  return (
    <div className="min-h-screen flex item-center items-center justify-center my-8">
      <div className="text-center px-4">
        <div className="text-8xl mb-6"> <Image className="w-132 h-72" src={logoimg} alt="404 image" preload={true} placeholder="blur" aria-label="404 Image" /></div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Page Not Found!
        </h1>
        <p className="text-gray-500 text-xl mb-8">
            Oops! The page you're looking for doesn't exist.
        </p>
        <Link
      href="/"
      className="inline-flex items-center justify-center p-4 hover:bg-blue-300 border-2 border-black/10 text-neutral-800 hover:text-black rounded-xl font-semibold text-lg transition-colors duration-200"
      aria-label="Go to homepage"
    >
      <Image 
        src={homeIcon} 
        alt="" // Left blank because the aria-label on the link handles accessibility
        className="w-8 h-8"
        priority
      />
    </Link>
      </div>
    </div>
  );
}
