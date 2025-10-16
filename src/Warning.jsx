import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Warning() {

    const location = useLocation();
    const { email, password } = location.state || {};

    return(
        <div className="bg-white rounded-xl shadow-xl p-8">
            <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                <div className="h-14 w-14 rounded-full bg-red-100 flex items-center justify-center">
                    <svg
                    className="h-8 w-8 text-red-600"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden
                    >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.29 3.86l-7.5 13A1 1 0 003.71 18h16.58a1 1 0 00.86-1.5l-7.5-13a1 1 0 00-1.72 0z" />
                    </svg>
                </div>
                </div>

                <div className="flex-1">
                <h2 className="text-2xl font-semibold">Perhatian: Kamu terkena <strong className="text-red-500">Phising</strong> (Simulasi)</h2>
                <p className="mt-2 text-gray-600">
                    Kamu baru saja diminta memasukkan kredensial pada sebuah form yang menyerupai aplikasi
                    resmi Dana. Tetap waspada saat memasukan data pribadi penting
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold">Dampak Phishing</h3>
                    <ul className="mt-2 text-sm text-gray-600 list-disc ml-5 space-y-1">
                        <li>Pencurian identitas & akses akun</li>
                        <li>Kerugian finansial atau penyalahgunaan akun</li>
                        <li>Kebocoran data pribadi dan reputasi</li>
                    </ul>
                    </div>

                    <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold">Ciri-ciri Phishing</h3>
                    <ul className="mt-2 text-sm text-gray-600 list-disc ml-5 space-y-1">
                        <li>Alamat pengirim atau domain tidak sesuai</li>
                        <li>Permintaan kredensial lewat link/halaman yang tidak terpercaya</li>
                        <li>Desakan mendesak (sesuatu akan diblokir / waktunya sedikit)</li>
                    </ul>
                    </div>

                    <div className="p-4 border rounded-lg">
                    <h3 className="font-semibold">Apa yang harus dilakukan</h3>
                    <ul className="mt-2 text-sm text-gray-600 list-disc ml-5 space-y-1">
                        <li>Jangan masukkan kredensial kalau ragu</li>
                        <li>Periksa URL dan sertifikat (https, domain benar)</li>
                        <li>Laporkan email/halaman ke tim keamanan</li>
                        <li>Gunakan 2FA & ubah password jika ragu</li>
                    </ul>
                    </div>
                </div>

                <div className="mt-6 border-t pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="text-sm text-gray-600">
                    <p>Ringkasan aksi kamu:</p>
                    <ul className="mt-2">
                        <li>Email diisi: {email ? <b className="text-green-600">{email}</b> : <b className="text-red-600">Tidak</b>}</li>
                        <li>Password diisi: {password ? <b className="text-green-600">{password}</b> : <b className="text-red-600">Tidak</b>}</li>
                    </ul>
                    <p className="mt-2 text-xs text-gray-400">
                        Catatan: Ini hanya simulasi. Sistem ini
                        tidak menyimpan teks kredensial apapun.
                    </p>
                    </div>

                    <div className="flex gap-3">
                    <Link
                        to={'/'}
                        className="px-4 py-2 border rounded-md text-sm hover:bg-gray-50"
                    >
                        Coba lagi (simulasi ulang)
                    </Link>

                    <Link
                        to="https://www.ibm.com/id-id/think/topics/phishing"
                        target="_blank"
                        className="px-4 py-2 bg-black text-white rounded-md text-sm"
                    >
                        Pelajari lebih lanjut
                    </Link>
                    </div>
                </div>

                <div id="learn-more" className="mt-8 bg-gray-50 p-4 rounded-md">
                    <h4 className="font-semibold">Sumber daya singkat</h4>
                    <ol className="mt-2 text-sm text-gray-600 list-decimal ml-5 space-y-1">
                    <li>Selalu cek URL & sertifikat</li>
                    <li>Jangan klik link mencurigakan di email/WA</li>
                    <li>Gunakan password manager & 2FA</li>
                    <li>Laporkan ke tim keamanan internal</li>
                    </ol>
                </div>
                </div>
            </div>
        </div>
    )
}