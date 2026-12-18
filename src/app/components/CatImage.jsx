'use client';

import Image from 'next/image';

export default function CatImage({ animal }) {
    if (!animal.asset?.url) {
        return null;
    }

    return (
        <Image
            src={animal.asset.url}
            width={500}
            height={252}
            alt={animal.name}
        />
    );
}