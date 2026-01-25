'use client'
import { ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

import Link from 'next/link'
import { APP_NAME } from '@/lib/constants'
// import Image from 'next/image'

// import useSettingStore from '@/hooks/use-setting-store'
// import { Select, SelectContent, SelectItem, SelectTrigger } from '../ui/select'

// import { SelectValue } from '@radix-ui/react-select'
// import { useLocale, useTranslations } from 'next-intl'
// import { usePathname, useRouter } from '@/i18n/routing'
// import { i18n } from '@/i18n-config'

export default function Footer() {

    return (
        <footer className='bg-black  text-white underline-link'>
            <div className='w-full'>
                <Button
                    variant='ghost'
                    className='bg-gray-800 w-full  rounded-none '
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    <ChevronUp className='mr-2 h-4 w-4' />
                    Back to top
                </Button>
            </div>
            <div className='p-4'>
                <div className='flex justify-center gap-3 text-sm'>
                    <h3 className='font-bold mb-2'>Condition of use</h3>
                    <Link href='/page/conditions-od-use'>Conditions Of Use</Link>

                    <Link href='/page/careers'>Privacy Notice</Link>

                    <Link href='/page/blog'>Help</Link>
                </div>
                <div className="flex justify-center text-sm">
                    <p>©️ 2000-2025, {APP_NAME}, inc or its affiliates</p>

                </div>
                <div className="flex justify-center text-sm text-gray-400">
                    123, nati imli mau-aima prayagraj ,UP India zip 212507 | +919988776655
                </div>

            </div>





        </footer>
    )
}