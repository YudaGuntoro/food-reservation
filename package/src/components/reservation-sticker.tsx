import Image from "next/image";
export default function ReservationSticker({ onClick }: { onClick: () => void }) {
 return <button type="button" className="reservation-sticker reservation-grill" onClick={onClick} aria-label="Reservasi BBQ Gogiggrill"><Image src="/images/ui/reservasi-grill.png" alt="" width={100} height={100} sizes="100px" /><span><small>BBQ TIME!</small><b>YUK, GRILL!</b><strong>Reservasi sekarang</strong></span></button>;
}
