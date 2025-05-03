// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { MapPin, Truck } from "lucide-react";
// import Image from "next/image";

// export function DeliveryAnnouncementPopup({
//   open,
//   onOpenChange,
// }: {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
// }) {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="sm:max-w-[500px]">
//         <DialogHeader>
//           <DialogTitle className="text-2xl font-bold text-primary">
//             Print Delivery is Here! 🚀
//           </DialogTitle>
//           <DialogDescription>
//             Get your prints delivered right to your door
//           </DialogDescription>
//         </DialogHeader>

//         <div className="flex flex-col items-center space-y-4 my-4">
//           <div className="relative w-full h-48">
//             <Image
//               src="/delivery.png"
//               alt="Printeaze delivery illustration"
//               fill
//               className="object-contain"
//             />
//           </div>

//           <div className="grid grid-cols-1 gap-3 w-full">
//             <div className="flex items-center gap-3">
//               <div className="bg-green-100 p-2 rounded-full">
//                 <MapPin className="h-5 w-5 text-green-600" />
//               </div>
//               <p className="text-sm font-medium">
//                 No need to leave your hall or room anymore!
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="bg-green-100 p-2 rounded-full">
//                 <Truck className="h-5 w-5 text-green-600" />
//               </div>
//               <p className="text-sm font-medium">
//                 Same-day delivery at cheapest prices
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="bg-green-100 p-2 rounded-full">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   width="20"
//                   height="20"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   className="text-green-600"
//                 >
//                   <path d="M12 2v20" />
//                   <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
//                 </svg>
//               </div>
//               <p className="text-sm font-medium">
//                 Save money and time with our affordable delivery service
//               </p>
//             </div>
//           </div>
//         </div>

//         <DialogFooter className="flex flex-col gap-2">
//           <PrintDialog
//             trigger={
//               <Button
//                 onClick={() => onOpenChange(false)}
//                 className="w-full btn-primary text-white"
//               >
//                 Get Started Now
//               </Button>
//             }
//           />
//           <PrintDialog
//             trigger={
//               <Button
//                 onClick={() => onOpenChange(false)}
//                 variant="outline"
//                 className="w-full"
//               >
//                 Learn More
//               </Button>
//             }
//           />
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// }
