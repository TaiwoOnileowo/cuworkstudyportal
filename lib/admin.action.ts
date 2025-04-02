// "use server";

// import { base } from "./airtable";
// const placementLetters = [
//   // {
//   //   matricNo: "21AF028631",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/4cztihpq7nji0t9pydsar/Placement-letters2-1.pdf?rlkey=2i0beegumhwfhnnojcua3mk6k&dl=0",
//   //   fileName: "Placement letters2-1.pdf",
//   // },
//   // {
//   //   matricNo: "240000060",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/45klekaigx4h4ltbmur4z/Placement-letters2-10.pdf?rlkey=2org6i1ar9pkym1gjybfz7duo&dl=0",
//   //   fileName: "Placement letters2-10.pdf",
//   // },
//   // {
//   //   matricNo: "23PCP02606",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/d0bo5lb5rrf95ynkll95y/Placement-letters2-11.pdf?rlkey=x4k29t87c284b01pezowcgfet&dl=0",
//   //   fileName: "Placement letters2-11.pdf",
//   // },
//   // {
//   //   matricNo: "240000140",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/7zgmsdq4ql7dn73sl1jrk/Placement-letters2-12.pdf?rlkey=q8071cs4cxp3lkgj76cv04ml7&dl=0",
//   //   fileName: "Placement letters2-12.pdf",
//   // },
//   // {
//   //   matricNo: "21AA028363",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/oh4y8lp6p7jsv8prwczrl/Placement-letters2-13.pdf?rlkey=dbpcc0z1hwfy1an6loueraxh6&dl=0",
//   //   fileName: "Placement letters2-13.pdf",
//   // },
//   // {
//   //   matricNo: "23CI033287",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/c5lz2ccedfprky3362153/Placement-letters2-14.pdf?rlkey=b8zskuv4uwtnf42jksllbv245&dl=0",
//   //   fileName: "Placement letters2-14.pdf",
//   // },
//   // {
//   //   matricNo: "23AH032290",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/iemc5szdyvofx60zpc2wi/Placement-letters2-15.pdf?rlkey=05q8ur596z84pj30w6ooj1jsw&dl=0",
//   //   fileName: "Placement letters2-15.pdf",
//   // },
//   // {
//   //   matricNo: "21CD030061",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/f2oj9lmt1b995kqflx5gh/Placement-letters2-16.pdf?rlkey=tf2os4i39rhgtva7d0e9ed1s7&dl=0",
//   //   fileName: "Placement letters2-16.pdf",
//   // },
//   // {
//   //   matricNo: "21AF028638",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/gaplwj4vmabv01kajjk5q/Placement-letters2-19.pdf?rlkey=peaff24fl6rg8wppxoioc1zsa&dl=0",
//   //   fileName: "Placement letters2-19.pdf",
//   // },
//   // {
//   //   matricNo: "21AC028587",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/uzh5is6a1t2ua60vwqdy4/Placement-letters2-17.pdf?rlkey=73966tu0iuom4blbvxl0d5qlc&dl=0",
//   //   fileName: "Placement letters2-17.pdf",
//   // },
//   // {
//   //   matricNo: "22CJ031061",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/c9bmmr3t21v37w6xtvr29/Placement-letters2-18.pdf?rlkey=wcxwgnag4crawlii7k0rs27t8&dl=0",
//   //   fileName: "Placement letters2-18.pdf",
//   // },
//   // {
//   //   matricNo: "22AA030477",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/chbu36bnf19t0u1grlxre/Placement-letters2-2.pdf?rlkey=gmpeam90bj4acw5gjfhzw8eo7&dl=0",
//   //   fileName: "Placement letters2-2.pdf",
//   // },
//   {
//     matricNo: "22AA030485",
//     url: "https://dl.dropboxusercontent.com/scl/fi/i5tk4yml826ojh0n0egil/Placement-letters2-3.pdf?rlkey=bel3u5ejo4s8dejpmhf2h23gr&dl=0",
//     fileName: "Placement letters2-3.pdf",
//   },
//   // {
//   //   matricNo: "23PAA02512",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/lbaafpawg00a1lngcx7dq/Placement-letters2-4.pdf?rlkey=k7grapdz6i599nxf91v3yled5&dl=0",
//   //   fileName: "Placement letters2-4.pdf",
//   // },
//   // {
//   //   matricNo: "23AA032602",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/rgt24h65p12zugvvfqnxh/Placement-letters2-5.pdf?rlkey=k8wc4y3wzf77zpjknojcgf13g&dl=0",
//   //   fileName: "Placement letters2-5.pdf",
//   // },
//   // {
//   //   matricNo: "17AI022254",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/8flm7av05rmwn3b2z02zy/Placement-letters2-6.pdf?rlkey=sbrpt6r4hdzmet446lxvgdpbj&dl=0",
//   //   fileName: "Placement letters2-6.pdf",
//   // },
//   // {
//   //   matricNo: "23PAB02526",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/4z7s4ixw9in6fh3nmxx4m/Placement-letters2-7.pdf?rlkey=kpl3t1e92rge0di7uq293vjuv&dl=0",
//   //   fileName: "Placement letters2-7.pdf",
//   // },
//   // {
//   //   matricNo: "16AH020384",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/8fnzk2j85gbixdjw6h6dg/Placement-letters2-8.pdf?rlkey=2c91miblgcje06qnugxh2spgb&dl=0",
//   //   fileName: "Placement letters2-8.pdf",
//   // },
//   // {
//   //   matricNo: "23PBF02622",
//   //   url: "https://dl.dropboxusercontent.com/scl/fi/fbpldjba77td6v80c7d65/Placement-letters2-9.pdf?rlkey=yk8hrnlvlk6kkqsfj50pu3f2c&dl=0",
//   //   fileName: "Placement letters2-9.pdf",
//   // },
// ];
// export async function approve(): Promise<string[]> {
//   const table = base("Applications");
//   const updatedRecordIds: string[] = [];

//   // Process each placement letter
//   for (const letter of placementLetters) {
//     try {
//       // Step 1: Find the record ID for the student
//       const records = await table
//         .select({
//           maxRecords: 1,
//           filterByFormula: `{Matric Number} = "${letter.matricNo}"`,
//         })
//         .firstPage();

//       if (records.length === 0) {
//         console.warn(`No record found for student: ${letter.matricNo}`);
//         continue;
//       }

//       const recordId = records[0].id;

//       await table.update(recordId, {
//         "Application Status": "Approved",
//       });

//       console.log(`Updated record for ${letter.matricNo}`);
//       updatedRecordIds.push(recordId);
//     } catch (error) {
//       console.error(`Error updating record for ${letter.matricNo}:`, error);
//     }
//   }

//   return updatedRecordIds;
// }
// export async function updatePlacementLetters(): Promise<string[]> {
//   const table = base("Applications");
//   const updatedRecordIds: string[] = [];

//   // Process each placement letter
//   for (const letter of placementLetters) {
//     try {
//       // Step 1: Find the record ID for the student
//       const records = await table
//         .select({
//           maxRecords: 1,
//           filterByFormula: `{Matric Number} = "${letter.matricNo}"`,
//         })
//         .firstPage();

//       if (records.length === 0) {
//         console.warn(`No record found for student: ${letter.matricNo}`);
//         continue;
//       }

//       const recordId = records[0].id;

//       // Step 2: Update the record with the placement letter attachment
//       await table.update(recordId, {
//         "Placement Letter": [
//           {
//             url: letter.url,
//             filename: letter.fileName,
//           },
//         ],
//       });

//       console.log(`Updated record for ${letter.matricNo}`);
//       updatedRecordIds.push(recordId);
//     } catch (error) {
//       console.error(`Error updating record for ${letter.matricNo}:`, error);
//     }
//   }

//   return updatedRecordIds;
// }
