'use client';

import { redirect } from 'next/dist/server/api-utils';
import Image from 'next/image';

export default function CatImage({ src, name }) {
    return (
        <Image
            src={src}
            width={500}
            height={252}
            alt={name}
        />
    );
}