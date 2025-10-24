import React from 'react';
import Image from 'next/image';
import { blogPosts } from '../constants';
import { useTranslations } from 'next-intl';

const BlogPost:React.FC = () => {
  const t = useTranslations('LandingPage');

  return (
    <div>
      <h2 className="lg:pt-20 md:pt-10 pt-6 lg:pb-10 md-pb-6 pb-4 font-bold lg:text-[40px] md:text-3xl text-2xl text-center">{t('latestBlogPosts')}</h2>
      <div className="flex gap-7 flex-wrap md:flex-nowrap lg:px-24 px-6 lg:pb-24 md:pb-16 sm:pb-12 pb-5">
        {blogPosts.map((blog) => {
          return <div className="px-2 w-full" key={blog.id}>
            <div className="relative">
              <Image src={blog.image} alt="blog image" width={387} height={258} className="rounded-[14px] w-full"/>
              <div
                className="absolute rounded-3xl bg-white top-4 left-4 px-3 py-1 lg:text-xs text-[10px] font-Urbanist text-CharcoalBlue">
                {t(blog.tagKey)}
              </div>
            </div>

            <div className="flex pt-4 pb-[1.5px] ">
              <p className="font-QuicksandBold lg:text-[13px] text-[10px] font-normal text-CharcoalBlue pr-6">{blog.author}</p>
              <p className="font-QuicksandBold lg:text-[13px] text-[10px] font-normal text-CharcoalBlue">{blog.date}</p>
            </div>
            <p className="font-QuicksandBold lg:text-lg text-base font-medium text-CharcoalBlue">{t(blog.titleKey)}</p>
          </div>
        })}
      </div>
    </div>
  );
}

export default BlogPost;
