'use client';
import Image from 'next/image';
import Spinner from '../user/spinner';
import { DeleteModalProps } from '../types';

export default function DeleteModal({
  onClose,
  onConfirm,
  title = 'Are you sure?',
  description = 'This action cannot be undone. Do you really want to delete?',
  loading = false,
}: DeleteModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 bg-OffWhite sm:rounded-2xl p-11 w-full sm:max-w-lg h-screen sm:h-auto mx-0 sm:mx-5">
        <button
          onClick={onClose}
          className="absolute top-7 right-[30px] text-gray-500 hover:text-gray-700 hover:cursor-pointer"
        >
          <Image src="/assets/authentication/close.svg" alt="Close Icon" width={18} height={18} />
        </button>
        <h2 className="text-DullBlack font-bold text-3xl text-center">{title}</h2>
        <p className="pt-2 font-normal text-DarkGray text-lg text-center">{description}</p>
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md border border-Silver text-DarkGray hover:cursor-pointer hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-6 py-2 rounded-md bg-Primary text-white hover:cursor-pointer hover:bg-opacity-90 transition flex items-center gap-2"
          >
            Delete {loading && <Spinner/>}
          </button>
        </div>
      </div>
    </div>
  );
}
