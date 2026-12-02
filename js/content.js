/* ==========================================================================
   AsOne user guide — ALL the words live in this one file.
   To fix a typo or change a step, edit it here. No other file needs touching.

   Text formatting you can use inside any string:
     **bold**                      -> bold (use for button / field names)
     [link text](#/route)          -> link inside the guide

   Screenshots ("shots") are written as { f: "folder/file-name", c: "what to capture" }.
   The picture shown is images/<f>.png  (.jpg .jpeg .webp also work).
   Drop the file in the images folder and it appears. Nothing else to edit.
   ========================================================================== */

window.GUIDE = (function () {
  var S = function (f, c) { return { f: f, c: c }; };

  /* ---------------------------------------------------------------------
     SHARED SECTIONS — written once, reused by several roles
     --------------------------------------------------------------------- */

  var receiving = {
    id: "receiving",
    title: "Receiving a delivery",
    where: "Left menu → Operations → Receiving",
    intro: "Use this when a van arrives from a Tailoring Center and the garments have been counted. Keep the **paper packing list** the driver brought. It is the list of what the Tailoring Center says it loaded. This is the only place deliveries are entered.",
    shot: S("shared/receiving-overview", "The Receiving screen with the 4-step bar across the top (Select PO, Packing List, Compare, Confirm)"),
    tasks: [{
      title: "Record a delivery, step by step",
      steps: [
        { t: "Click **Receiving** in the menu on the left.", shot: S("shared/receiving-1-select", "Receiving screen, stage 1 of 4 (Select PO): the order picker and packing list boxes") },
        "Under **Select Production Order**, choose the order this delivery belongs to. It reads like *PO-100016 — Rwanyabihuka*.",
        "In **Packing List Number**, type the number on the driver's paper exactly as written.",
        "Pick the **Date Received** (the day the goods really arrived). Type the driver's name in **Carrier / Driver Name** if you have it.",
        "Click **Save & Continue to Compare**.",
        { t: "On the **Compare** step you see one row per garment. Under **Received (In)** type the number you physically counted. The box starts empty on purpose. The system never guesses what arrived.", shot: S("shared/receiving-2-compare", "Receiving screen, stage 3 of 4 (Compare): the table with counts typed in") },
        "If the driver's paper says a different number from your count, untick **As per packing list** on that row and type the paper's number. Add a **Reason** for any line that is not *Complete*.",
        "Read the coloured sentence on the right before you finish (see the table below).",
        "Click **Confirm & Finalize Receipt**.",
        { t: "The last screen tells you whether the stock was added straight away. Click **Record Another** if another van is waiting. It clears every box.", shot: S("shared/receiving-4-confirm", "Receiving screen, stage 4 of 4 (Confirm): the confirmation") }
      ],
      table: {
        head: ["Colour sentence", "What it means", "What you do"],
        rows: [
          ["🟢 **Order complete**", "Everything the order asked for has now arrived.", "Nothing. Finish."],
          ["🟡 **Part delivery**", "Your count matches the paper. The rest is still being made.", "Nothing. This is **not** a problem."],
          ["🔴 **Shortage**", "Fewer garments arrived than the paper said were sent.", "Write what happened in **Reconciliation Notes**. Settle it with the driver before they leave."],
          ["🔴 **More than declared**", "More garments arrived than the paper says.", "Check the count and the paper, then write what was agreed in the notes."]
        ]
      },
      tips: ["Most deliveries post to stock immediately when you finish. If instead it says **recorded, not posted**, nothing in stock has changed yet — see \"Post a delivery that was recorded but not added to stock\" below for why and what to do.",
             "If it refuses to finish, a red banner at the top says why. The most common reason is a packing list number already used on this order. Nothing is saved until you fix it."]
    }, {
      title: "When an order arrives in two (or more) deliveries",
      steps: [
        "Record each delivery on its own, exactly as above.",
        "Choose the **same production order** each time. The system remembers what already came in and shows what is still owed.",
        "Always use the **packing list number from the new paper**."
      ],
      warns: ["Typing a packing list number that is already recorded against that order is refused. This protects you from adding the same stock twice."],
      tips: ["A part-delivery is not a shortage. If 60 arrived and the paper said 60, that is a complete delivery of what was sent. The other 40 are still being made."]
    }, {
      title: "Post a delivery that was recorded but not added to stock",
      steps: [
        "Open **Receipts** in the menu (or open the production order the delivery belongs to).",
        "Find the delivery marked **recorded, not posted**.",
        "Click **Post to inventory**, then confirm."
      ],
      warns: ["Posting adds the stock and **cannot be undone**."]
    }]
  };

  var receipts = {
    id: "receipts",
    title: "Receipts (past deliveries)",
    where: "Left menu → Operations → Receipts",
    intro: "Every delivery that has been recorded, newest first, whether or not the stock has been added yet.",
    shot: S("shared/receipts", "The Receipts list, ideally showing the yellow 'not posted' warning banner"),
    tasks: [{
      title: "Find, read and print a past delivery",
      steps: [
        "Click **Receipts** in the menu.",
        "Look at the banner at the top. If it says some deliveries are **not posted**, open one and post it. Until then that stock is not counted anywhere.",
        "Narrow the list with **Tailoring Center** or **Status** (Posted / Not posted).",
        "Click a row to see what was expected, what arrived and any difference.",
        "Click **Print** (top right), then print it or save it as a PDF."
      ],
      tips: ["Only know the order, not the delivery? Open **Production Orders**, click the order, and its deliveries are listed on the right."]
    }]
  };

  var inventoryBase = {
    id: "inventory",
    title: "Inventory (stock levels)",
    where: "Left menu → Inventory & Products → Inventory",
    shot: S("shared/inventory", "The Inventory screen, Stock tab, with the filter bar visible")
  };

  var uniformKitsBrowse = {
    id: "kits",
    title: "Uniform Kits (browse)",
    where: "Left menu → Inventory & Products → Uniform Kits",
    intro: "A **kit** is a ready-made bundle of garments that a school can order as one line, for example a full 'Nursery boy, day' set. Nothing is stored as a kit in the warehouse. When one is ordered the system splits it into the separate garments. A kit has no price of its own. Its price is the total of its garments at today's prices.",
    shot: S("shared/kits", "The Uniform Kits screen: filter bar and a grid of kit cards with prices"),
    tasks: [{
      title: "Find the right kit",
      steps: [
        "Click **Uniform Kits** in the menu. Each kit is a card showing what is in it, how many items, and the price.",
        "Use **Class band**, **Gender** and **Day or boarder** together to narrow down to the group you need.",
        "Click **View Detail** on a card to see every garment in it."
      ]
    }]
  };

  var stockHistory = {
    id: "stock-history",
    title: "Stock History",
    where: "Left menu → Inventory & Products → Stock History",
    intro: "The complete record of every movement of every garment: deliveries in, picks, shipments, transfers and corrections. Newest first. **Nothing here can be edited.** A wrong entry is fixed by adding an opposite entry, never by changing history.",
    shot: S("shared/stock-history", "Stock History table with the filter bar and the 'Movement' badges"),
    tasks: [{
      title: "Trace what happened to a garment",
      steps: [
        "Click **Stock History** in the menu.",
        "Filter by **SKU** (one exact garment and size), movement type, or date range. It starts on the last 30 days.",
        "Click a row to see its full detail, including where the stock came from and went to, and the document behind it.",
        "Click **Export CSV** to download the list as a spreadsheet."
      ],
      tips: ["A running **Balance** column appears only when you narrow to exactly one garment in one warehouse. A balance across several garments would mean nothing."]
    }]
  };

  var backorders = {
    id: "backorders",
    title: "Backorders",
    where: "Left menu → Operations → Backorders",
    intro: "Orders that are **paid for** but cannot be packed yet because at least one garment is short. AsOne never ships part of an order, so one missing garment holds the whole order. Nothing here is created or ticked off by hand. An order appears the moment it is short and disappears on its own once stock arrives. The list is always **oldest first**. That is a fairness rule and cannot be re-sorted.",
    shot: S("shared/backorders", "The Backorders list with the 'Waiting on' column and Transfer buttons"),
    tasks: [{
      title: "Hand a stuck order to a warehouse that has the stock",
      steps: [
        "Click **Backorders** in the menu.",
        "Find the order. **Waiting on** shows exactly which garments are short and by how much.",
        "Click **Transfer**.",
        "Pick a warehouse from **Transfer to**. The list only shows warehouses that hold enough of **every** garment on the order. If it is empty, nobody can fill it yet. The order is waiting on the Tailoring Centers instead.",
        "Optionally write a **Reason**.",
        "Click **Transfer the order**.",
        "From here it is the other warehouse's job: they pick it and ship it **straight to the school**, bypassing your site entirely. You will not see it again unless something goes wrong."
      ],
      tips: ["This only changes who is responsible. No stock moves until the other warehouse picks the order."]
    }]
  };

  var profile = {
    id: "profile",
    title: "My Profile",
    where: "Left menu → Profile & Account → My Profile",
    intro: "Your own name and contact details. This is the only screen where you edit something about yourself. Your role and your school or warehouse are set by a lead (from Users & Roles), not here.",
    shot: S("shared/profile", "The My Profile screen")
  };

  var shipmentsPickDespatch = {
    id: "shipments",
    title: "Shipments (picking and sending)",
    where: "Left menu → Operations → Shipments",
    intro: "Two tabs: **To Pick** (orders waiting to be packed) and **Despatched** (everything already sent). *Despatch* simply means 'send out'.",
    shot: S("shared/shipments-to-pick", "Shipments, To Pick tab: the three tiles, the 'Ready to Despatch' panel and the backlog table"),
    tasks: [{
      title: "Pick a school order",
      steps: [
        "Click **Shipments**. It opens on **To Pick**.",
        "The three tiles show **Ready to Pick**, **Picked** (waiting for a van) and **Completed Today**.",
        "In **Order Picking Backlog**, find the order. You can filter by *All / Not picked / Picked*.",
        "Click **Start Pick** on a ready order and confirm."
      ],
      warns: ["Picking reserves every garment on the order straight away. They stop being available to any other order, and you cannot undo it from here."]
    }, {
      title: "Send a van out",
      steps: [
        "Still on **To Pick**, look at the **Ready to Despatch** panel above the table. It lists each school that has at least one picked order waiting.",
        "Click **Despatch** next to a school, then confirm. Every picked order for that school goes out together as one van."
      ],
      tips: ["Each order now shows as **Shipped** on the school's own Orders screen. The school confirms it arrived; you take no further action unless they report a problem."],
      warns: ["Despatching cannot be undone."]
    }, {
      title: "See what has already been sent, and reprint the packing list",
      shot: S("shared/shipments-despatched", "Shipments, Despatched tab: the history table"),
      steps: [
        "Click the **Despatched** tab.",
        "Filter by school (or by warehouse if you can see more than one).",
        "Click a shipment to see the combined packing list and every order on that van, plus whether the school has confirmed it arrived.",
        "Click **Print Packing List** to print it again."
      ],
      tips: ["A van still *In transit* after 14 days is flagged with the number of days so it stands out."]
    }]
  };

  var shipmentsView = {
    id: "shipments",
    title: "Shipments",
    where: "Left menu → Operations → Shipments",
    intro: "The screen opens on the **Despatched** tab: a read-only archive of everything that has already left a warehouse. The **To Pick** tab (orders waiting to be packed) is linked from the page.",
    shot: S("shared/shipments-despatched", "Shipments, Despatched tab: the history table"),
    tasks: [{
      title: "Look up what has been sent",
      steps: [
        "Click **Shipments** in the menu.",
        "Filter by school, warehouse or date.",
        "Click a row to open that shipment: carrier, items and whether the school has confirmed arrival.",
        "Click **Print Packing List** to print it again."
      ],
      tips: ["A shipment *In transit* for more than 14 days is flagged with the number of days.", "To pick or despatch orders, use the **To Pick** tab. On that tab, **Start Pick** reserves all the garments on an order and **Despatch** sends every picked order for one school out as a single van. Both are permanent, so do them only with a ready order in front of you."]
    }]
  };

  var stockTransfers = {
    id: "stock-transfers",
    title: "Stock Transfers",
    where: "Left menu → Operations → Stock Transfers",
    intro: "Moving garments from one of your warehouses to another. No money changes hands. A transfer only changes **where** stock sits, not what it is worth. A transfer is **Prepared** (nothing has moved yet) or **Posted** (both warehouses' records are updated).",
    shot: S("shared/stock-transfers", "Warehouse Transfers: the three tiles, New Transfer button, and the table with PREPARED / POSTED badges"),
    tasks: [{
      title: "Move stock between two warehouses",
      steps: [
        "Click **New Transfer**.",
        "Choose the **Source** and the **Destination** warehouse. They must be different.",
        "Click **Add Product SKU** for each garment. Pick the garment and the quantity. The screen shows what the source holds and will not let you ask for more.",
        "Optionally give a **Reason for Transfer** and notes.",
        "Click **Submit Transfer**. It is saved as **PREPARED**.",
        "Open the transfer from the list and **Post** it to actually move the stock."
      ],
      warns: ["Nothing has moved until you post. Posting writes one 'out' and one 'in' record and **cannot be undone**."],
      tips: ["The three tiles (**Awaiting Posting**, **Posted**, **Units Moved**) cover the same dates as the table. A banner warns you if any transfer on the page is still prepared but not posted.",
             "A transfer can sit as **PREPARED** for as long as needed, by design, so a physical move and the system record don't have to happen in the same moment. Anyone with access can post it, not only whoever created it — it is not stuck waiting on one person."]
    }]
  };

  var reportsLeads = {
    id: "reports",
    title: "Reports",
    where: "Left menu → Overview → Reports",
    intro: "A page of report cards grouped as **Inventory**, **Operations**, **Schools** and **Pricing**. A report that works is a blue link. A report that has no screen yet is shown **greyed out** instead of hidden, so you can see what is planned.",
    shot: S("shared/reports-index", "The Reports index with the four category cards"),
    tasks: [{
      title: "Open a report",
      steps: [
        "Click **View Report** on a card, or click a report's name if it is a link.",
        "Use the filter bar at the top (as-of date, SKU search). Your filters follow you when you move between reports.",
        "Click **Export CSV** on a report to open the exact rows on screen in Excel."
      ]
    }]
  };

  var schools = {
    id: "schools",
    title: "Schools",
    where: "Left menu → Locations → Schools",
    intro: "The list of every school that orders uniforms.",
    shot: S("shared/schools", "The Schools list with filter bar and the Add school button"),
    tasks: [{
      title: "Add a school",
      steps: [
        "Click **Add school**.",
        "Fill in its name, its level (primary or high school) and **which warehouse serves it**.",
        "Save."
      ],
      tips: ["Click any school to see its order history and delivery details."]
    }]
  };

  var warehouses = {
    id: "warehouses",
    title: "Warehouses",
    where: "Left menu → Locations → Warehouses",
    intro: "One card per warehouse, each with live figures and two shortcuts: **View Dashboard** (that warehouse's own picking and delivery console) and **View Inventory** (stock, already filtered to that site).",
    shot: S("shared/warehouses", "The Warehouses card grid"),
    tasks: [{
      title: "Add or change a warehouse",
      steps: [
        "To add: click **Add warehouse**, fill in its name and choose which Tailoring Centers can supply it, then save.",
        "To change: click **Edit** (the pencil) on its card."
      ]
    }]
  };

  var tailoringCenters = {
    id: "tailoring-centers",
    title: "Tailoring Centers",
    where: "Left menu → Locations → Tailoring Centers",
    intro: "The workshops that make the garments.",
    shot: S("shared/tailoring-centers", "The Tailoring Centers cards"),
    tasks: [{
      title: "Add or change a center",
      steps: [
        "To add: click **Add centre**, fill in its name and contact details, then save.",
        "To change: click **Edit** on its card."
      ]
    }]
  };

  var users = {
    id: "users",
    title: "Users & Roles",
    where: "Left menu → Profile & Account → Users & Roles",
    intro: "Where staff accounts are made and managed. It has three tabs: **Users**, **Roles** (what each of the five roles is for) and **Permissions** (the full grid of what each role can reach, read-only). Only Program Leads and Operations Managers can see this screen.",
    shot: S("shared/users", "Users & Roles, Users tab, showing a pending-registration banner and the Add User button"),
    tasks: [{
      title: "Create an account for someone",
      steps: [
        "Click **Add User**.",
        "Step 1: type their first name, last name, email, (optional) phone and choose their **Role**. If the role needs one, choose their **Assigned Site**: a warehouse for Warehouse Staff, a school for School Staff.",
        "Click **Review**. Step 2 shows everything back to you.",
        "Click **Confirm**.",
        "A **one-time password** is shown on screen. Copy it and give it to the person directly. They must change it the first time they sign in."
      ],
      warns: ["The one-time password is shown **once** and is **never emailed**. If you lose it, set a new password on their account."]
    }, {
      title: "Approve or decline someone who signed up on their own",
      steps: [
        "A yellow banner at the top of the **Users** tab says how many people are waiting. Their rows appear at the top, marked **Pending**. (You can also reach them from the Dashboard's *Needs Attention* panel or the bell.)",
        "Click the pending row to open it.",
        "**Approve** (this opens the same name / role / site form, already filled in) or **Decline**.",
        "On approval, their account is created the same way as **Add User**, above: a one-time password is shown on screen for you to copy and hand to them directly."
      ],
      tips: ["Nothing is created until you act."]
    }]
  };

  var settingsLeads = {
    id: "settings",
    title: "Settings",
    where: "Left menu → Profile & Account → Settings",
    intro: "Organization-wide choices. Three tabs: **System Settings**, **Adjustment Reason Codes** and **Sizes**. Everything here is editable for you and read-only for everyone else.",
    shot: S("shared/settings-leads", "Settings, System Settings tab, with the Save Settings button at the bottom"),
    tasks: [{
      title: "Change organization settings",
      steps: [
        "Open the **System Settings** tab and edit what you need: **General Settings** (organization name, default warehouse, and so on), **Inventory Parameters** (default minimum stock for *new* garments), **System Alerts** or **Printing Preferences**.",
        "Click **Save Settings** to save everything on the tab in one go, or **Discard Changes** to go back to what was saved."
      ],
      warns: ["Each alert switch turns that alert on or off for **everyone**, immediately, the moment you save."],
      tips: ["Timezone and currency are fixed for now. Printing preferences are stored but nothing uses them yet.", "**Adjustment Reason Codes** and **Sizes** tabs save **row by row** as you edit, not with the Save Settings button. Reason codes are the list Finance picks from when posting a stock correction."]
    }]
  };

  var settingsReadOnly = {
    id: "settings",
    title: "Settings",
    where: "Left menu → Profile & Account → Settings",
    intro: "Organization-wide choices such as timezone, currency and alert defaults. You can **read** them so the screens look the same for everyone, but only leads can change them.",
    shot: S("shared/settings-readonly", "The Settings screen with read-only fields")
  };

  var dashboardAll = {
    id: "dashboard",
    title: "Dashboard",
    where: "Left menu → Overview → Dashboard",
    intro: "Your home screen: figures across **every** warehouse. The heading says *All warehouses* unless you narrowed the warehouse filter to one site. Nothing here changes data. It is an overview.",
    shot: S("shared/dashboard-all", "The full dashboard: KPI row, Needs Attention, Activity Timeline, warehouse breakdown, daily orders chart"),
    bullets: [
      "**KPI row** (top): headline counts for orders, stock and alerts.",
      "**Needs Attention**: anything waiting on a decision, such as sign-up requests, deliveries not yet posted, or differences. Click an item to jump to where you deal with it.",
      "**Activity Timeline**: a feed of recent events.",
      "**Weekly Report banner**: its download button is switched off for now. There is no report file behind it yet.",
      "**Warehouse Breakdown** and **Daily Orders chart**: the same figures split by site, and orders per day."
    ]
  };

  /* ---------------------------------------------------------------------
     ROLE-SPECIFIC SECTIONS
     --------------------------------------------------------------------- */

  var leadsOrdersRead = {
    id: "orders",
    title: "Orders (school orders)",
    where: "Left menu → Operations → Orders",
    intro: "Every school's orders, across the whole country. You can see status, school and billing, but you **cannot** place, change, release or cancel an order. Those actions belong only to School Staff. The **New Student Order** button never appears for you. You do see **View Invoices**, which opens the read-only invoice list.",
    shot: S("shared/orders-readonly", "Orders list: tab bar, filters, and the View Invoices button but no New Student Order button"),
    tasks: [{
      title: "Find an order",
      steps: [
        "Click **Orders** in the menu.",
        "Use the tabs: **Hold**, **In Progress** (paid and being packed), **Shipped**, **All Orders**.",
        "Narrow with the filters for school, status or order date.",
        "Click any row to see its full details and status trail. You can print its invoice or delivery slip from there."
      ]
    }]
  };

  var leadsProductionOrders = {
    id: "production-orders",
    title: "Production Orders",
    where: "Left menu → Operations → Production Orders",
    intro: "The list of everything a Tailoring Center has been asked to make. Each order has a number such as **PO-100024**. Write that number on paperwork and give it to the center.",
    shot: S("shared/production-orders", "The Production Orders list with the green Create Production Order button top right"),
    tasks: [{
      title: "Raise a production order",
      shot: S("shared/production-order-create", "The Create Production Order form, filled in, showing Garments Ordered on the right"),
      steps: [
        "Click **Production Orders** in the menu, then the green **Create Production Order** button (top right).",
        "Under **Tailoring Center**, choose who will make the garments.",
        "Under **Destination Warehouse**, choose where they should be delivered. Any center can supply any warehouse.",
        "**Order Date** is already today. Change it only if the order was agreed on an earlier day. Prices are taken from the price list in force on that date.",
        "Under **Required By**, pick the date the garments are needed. Leave it empty if no date was agreed. It cannot be before the order date.",
        "**Notes** is optional. Anything the center should know prints on the manifest they receive.",
        "On the right, under **Garments Ordered**, click **Add Garment**, choose the garment and size, then type the **Quantity** (whole numbers only).",
        "Leave **Agreed Price** empty to use the normal price list, or type a negotiated price.",
        "Click **Add Garment** again for each further line. A garment can appear only once per order.",
        "Check the **Estimated value** at the bottom, then click **Create Order**."
      ],
      tips: ["If **Create Order** is grey, something is unfinished. The grey bar at the bottom says what, usually a garment with no quantity or no garment chosen. The form blocks you rather than quietly dropping a line.",
             "Creating the order does not add anything to stock. The Tailoring Center now makes the garments; a warehouse records them later in **Receiving** when the van arrives, and stock only increases at that point."]
    }, {
      title: "Import many orders from a spreadsheet",
      shot: S("shared/production-order-import", "The import window showing the 'Step 1 — check file' result list"),
      intro: "For orders that already exist on paper and are too many to type, such as the 2027 orders the Tailoring Centers are already working on.",
      steps: [
        "On **Production Orders**, click the small **arrow** at the right end of the green **Create Production Order** button.",
        "Choose **Import production orders…**",
        "Click **Choose File** and pick the spreadsheet.",
        "Click **Step 1 — check file**.",
        "Read what comes back. It lists every order the file would create, with center, destination and number of garments. **Nothing has been saved at this point.**",
        "If it looks right, click **Yes, raise these N orders**."
      ],
      table: {
        head: ["Spreadsheet column", "Needed?", "Notes"],
        rows: [
          ["**reference**", "Yes", "Says which order each row belongs to. Rows sharing a reference become one order."],
          ["**Tailoring Centre**", "Yes", "Must be the same on every row of one order."],
          ["**Destination Warehouse**", "Yes", "Must be the same on every row of one order."],
          ["**SKU**", "Yes", "One exact garment and size. One row per garment."],
          ["**Ordered Quantity**", "Yes", "Whole numbers."],
          ["**Required By**", "Optional", "Same on all rows of one order."]
        ]
      },
      tips: ["If the file is refused, it lists **every** problem at once with the spreadsheet row number. Fix them all, then check again. The commonest is a SKU the catalogue does not have, which means the garments have not been imported yet.", "Imported orders show **Awaiting delivery**, exactly like one you raised by hand. Record deliveries against them using the same **Receiving** steps described in that section, and the status corrects itself."]
    }, {
      title: "Open an order and read its manifest",
      shot: S("shared/production-order-detail", "A production order's detail page: manifest table on the left, receipt history on the right"),
      steps: [
        "Click any row in the list.",
        "The table shows, for each garment: **Ordered**, **Shipped** (what the center's paper claimed), **Received** (what was actually counted), **Not accounted for** (shipped minus received) and **Outstanding** (still owed). A note from whoever received it shows beside the line it explains.",
        "Click **Print Manifest** for a sheet to give to the center or file.",
        "On the right, **Receipt History** lists every delivery against this order. If one says **recorded, not posted**, click **Post to inventory** to add that stock. This cannot be undone."
      ]
    }, {
      title: "Cancel an order",
      steps: [
        "Open the order.",
        "Click **Cancel Order** and confirm."
      ],
      warns: ["**Cancel Order** only appears while nothing has arrived (status is still *Awaiting delivery*). Once anything is received the order cannot be cancelled, because the center is owed for what it sent. A cancelled order is kept on record, not deleted."]
    }]
  };

  var leadsInventory = {
    id: "inventory",
    title: "Inventory (stock levels)",
    where: "Left menu → Inventory & Products → Inventory",
    shot: S("shared/inventory-leads", "Inventory, Stock tab: filter bar, table per warehouse, Export CSV and Create New SKU buttons"),
    intro: "Three tabs: **Stock** (every garment, one row per warehouse that holds it), **Total Stock** (all warehouses added together) and **Items** (the garment and price table). A **SKU** is one exact garment: the item, its size and its colour. The figures are worked out from every delivery and every issue. Nobody types a stock figure by hand, which is why recording deliveries properly matters.",
    tasks: [{
      title: "Check stock for a garment",
      steps: [
        "Click **Inventory**. Each row is one garment in one warehouse. **Available** is what is free to use.",
        "Filter by level, size, active/inactive, warehouse, or tick **Low Stock Only**. Or search by SKU or description.",
        "Click a row to open a side panel with full detail. From here you can **Edit** the **minimum stock** for that garment at that warehouse.",
        "Click **Export CSV** to open the exact rows on screen in Excel."
      ],
      tips: ["The warehouse filter is shared with the Dashboard and Reports. Changing it here changes what they show too."]
    }, {
      title: "Add a new SKU or garment",
      steps: [
        "To add a garment size: click **Create New SKU** (top right on the Stock tab), fill in the garment, size and any starting details, and save.",
        "To add a brand-new garment first: click the small arrow beside the create button → **New Item…**, fill it in and save. Then use **Assign sizes…** on the **Items** tab to give it the sizes it comes in.",
        "To bring in a spreadsheet of items: arrow menu → **Import items…**."
      ]
    }, {
      title: "Stock counts and corrections",
      steps: [
        "Counting stock and fixing the numbers (**Import stock count…**) posts a correction. **Only Finance can post corrections.**",
        "If you find a wrong count, there is no in-app hand-off screen for this: tell Finance directly (in person, by phone or by message) with the SKU, the warehouse, and the count you found. They post the correction from **Inv. Adjustments**."
      ]
    }]
  };

  var leadsKits = {
    id: "kits",
    title: "Uniform Kits",
    where: "Left menu → Inventory & Products → Uniform Kits",
    intro: "A **kit** is a bundle a school orders as one line (for example a full 'Nursery boy, day' set). No warehouse ever holds a kit. The moment one is ordered it becomes its separate garments. This screen is where the kit catalogue is built and kept up to date. The 2027 catalogue has 120 kits.",
    shot: S("shared/kits-leads", "Uniform Kits: filter bar, kit cards with prices, Create Kit button"),
    tasks: [{
      title: "Create a kit",
      steps: [
        "Click **Create Kit**.",
        "Name it, then set its **class band**, **gender** and **day / boarder** group.",
        "Add its garments and the quantity of each.",
        "Save. It appears immediately in the kit grid, active and ready for a school to order."
      ],
      tips: ["You never type a kit price. It is always the live total of its garments' current prices."]
    }, {
      title: "Find or change a kit",
      steps: [
        "Use **Class band**, **Gender** and **Day or boarder** together. With over a hundred kits this is the fastest way to one card.",
        "Click **View Detail** on a card to open and edit it."
      ]
    }]
  };

  /* ---------------------------------------------------------------------
     THE FIVE ROLES
     --------------------------------------------------------------------- */

  var roles = [];

  /* ---------- SCHOOL STAFF ---------- */
  roles.push({
    id: "school-staff",
    name: "School Staff",
    icon: "🏫",
    color: "green",
    tagline: "Order uniforms for your students and follow them until they arrive.",
    who: "You work at one school. You place student uniform orders, confirm when a parent has paid, print invoices, and confirm when the parcel arrives.",
    can: [
      "Place student orders (by kit or by single item) and type the student's name",
      "Confirm payment so the warehouse can start packing",
      "Cancel an order **before** payment is confirmed",
      "Confirm that a parcel arrived",
      "Find and print any invoice your school has raised",
      "Browse kits and check stock at the warehouse that serves you"
    ],
    cant: [
      "See other schools' orders, invoices or students. You only ever see **your own school**",
      "See the stock movement history (Stock History)",
      "Print a delivery slip. You get the paper slip inside the parcel instead",
      "See Production Orders, Receiving, Receipts, Shipments, Backorders, Reports, or manage Schools, Warehouses, Tailoring Centers or Users",
      "Change settings"
    ],
    sections: [
      {
        id: "dashboard",
        title: "Dashboard",
        where: "Left menu → Overview → Dashboard",
        intro: "Your home screen when you sign in. It shows your school's outstanding orders and recent activity. There is no notification bell for School Staff.",
        shot: S("school-staff/dashboard", "The School Staff dashboard home screen")
      },
      {
        id: "orders",
        title: "Orders",
        where: "Left menu → Operations → Orders",
        intro: "This is your main screen. It tracks every order your school has placed: what stage it is at, whether it has been paid for, and whether it has shipped. It has four tabs: **Hold**, **In Progress** (paid and being packed), **Shipped** and **All Orders**, plus a search box and filters for school, status and date.",
        shot: S("school-staff/orders", "The Orders screen with tab bar, filters and the table"),
        flow: ["Hold", "Released", "Picked", "Shipped", "Completed"],
        flowNote: "Every order moves through these stages. **You** move it from Hold to Released (by confirming payment) and from Shipped to Completed (by confirming arrival). The warehouse does the middle.",
        tasks: [
          {
            title: "Place a new order, item by item",
            shot: S("school-staff/new-order-items", "The New Student Order form with a few items added"),
            steps: [
              "On the Orders screen, click **New Student Order** (top right).",
              "Under **Order details**, type the student's name in **Student**. It is just a name so you can tell whose uniform it is. Students do not have their own accounts.",
              "Check the **Order date**. It decides which prices are used. If you back-date an order, it uses the prices from that date, not today's.",
              "Add a note in **Notes** if you want (optional).",
              "Under **What the student needs**, find the **Individual items** table and click **Add an item**.",
              "Choose an item from the dropdown and set the **Qty** (quantity).",
              "Click **Add an item** again for every garment needed. Click the **bin** icon on a row to remove it.",
              "Look at **Estimate at today's prices** at the bottom. It is only an estimate. The real invoice is created the moment you place the order.",
              "Click **Place order**."
            ]
          },
          {
            title: "Place a new order using a kit",
            shot: S("school-staff/new-order-kits", "The New Student Order form with a kit added above Individual items"),
            steps: [
              "Click **New Student Order**.",
              "Fill in **Student**, **Order date** and **Notes** as above.",
              "If your school's level has kits, you will see a **Kits** table above the individual items. Click **Add a kit**.",
              "Choose a kit (it shows how many items are in it) and set the **Qty**.",
              "You can mix kits and single items on the same order.",
              "Click **Place order**."
            ],
            tips: ["A kit is just a quick way to order several garments in one line. The system splits it into its garments for you."]
          },
          {
            title: "Change an order",
            steps: [
              "There is no edit button for the lines of an order once placed.",
              "If something is wrong **before** payment is confirmed, cancel the order (next task) and place a new one.",
              "After payment is confirmed the order is locked so the billing stays correct."
            ]
          },
          {
            title: "Cancel an order",
            steps: [
              "Open the order (click anywhere on its row).",
              "Scroll to **Fulfillment Queue Control** and click **Cancel Order**.",
              "Confirm, and type the reason.",
              "The invoice becomes **void**. Nothing is deleted, because the school may already have given the invoice number to a parent."
            ],
            warns: ["You can only cancel while the order is still on **Hold**, which means before you confirm payment."]
          },
          {
            title: "Confirm payment and release the order for packing",
            shot: S("school-staff/release-for-picking", "Fulfillment Queue Control with the Payment reference box and Release for Picking button"),
            intro: "This tells the warehouse the parent has paid and the order can be packed.",
            steps: [
              "Open the order. It must be on **Hold**.",
              "Under **Fulfillment Queue Control**, type the **Payment reference**. This is the receipt number from your payment system.",
              "Click **Release for Picking**."
            ],
            tips: ["From here your warehouse takes over: they pick the order, then despatch it. You will see it move from **Released** to **Picked** to **Shipped** with nothing further for you to do, until the parcel arrives and you confirm it below."],
            warns: ["The payment reference is **required** and cannot be added later. It is the only link between this order and the money collected."]
          },
          {
            title: "Confirm a parcel arrived",
            shot: S("school-staff/confirm-delivery", "Fulfillment Queue Control on a Shipped order with Confirm Delivery Received"),
            steps: [
              "When an order shows **Shipped**, open it.",
              "Under **Fulfillment Queue Control**, type a note in **Anything wrong? (optional)** if there is a problem to report.",
              "If more than one parcel is outstanding on this order, choose **Which parcel arrived**.",
              "Click **Confirm Delivery Received**. The order moves to **Completed**."
            ]
          },
          {
            title: "Find and print an invoice",
            shot: S("school-staff/invoices", "The invoice list opened from View Invoices, with the search box"),
            intro: "There is no *Invoices* item in the menu. You reach invoices from the Orders screen, because that is usually where you are standing when a parent hands you a receipt.",
            steps: [
              "On the Orders screen click **View Invoices** (top right, next to New Student Order).",
              "Type in the search box. It searches the **invoice number**, the **student name** and the **payment receipt number**, across every invoice your school has raised.",
              "Click a row to open the invoice.",
              "Click **Print Invoice**, or click **Open the order** to see the full order instead."
            ],
            tips: ["Already looking at an order? Click **Print Invoice** under Fulfillment Queue Control. The invoice number is the same as the order number."]
          }
        ]
      },
      Object.assign({}, uniformKitsBrowse, {
        intro: uniformKitsBrowse.intro + " You read this screen to decide **what** to order. The actual ordering happens on the New Student Order form, where the same kits appear as choices.",
        shot: S("school-staff/kits", "The Uniform Kits grid of cards")
      }),
      {
        id: "inventory",
        title: "Inventory",
        where: "Left menu → Inventory & Products → Inventory",
        intro: "Shows how much of each garment is in stock **right now** at the one warehouse that serves your school. It only shows the **Stock** tab. You cannot create, edit or change anything. Use it to check whether an item is in stock before or after placing an order.",
        shot: S("school-staff/inventory", "Inventory, Stock tab, at the school's serving warehouse")
      },
      profile,
      settingsReadOnly
    ],
    glance: [
      ["Dashboard", "Yes (your school)", "—", "No notification bell"],
      ["Orders", "Yes (own school only)", "Place, cancel (while on Hold), confirm payment, confirm delivery", "Your main screen"],
      ["Invoices", "Yes (own school only)", "—", "Reached from Orders → View Invoices"],
      ["Uniform Kits", "Yes", "—", "Browsing only"],
      ["Inventory", "Yes (Stock tab, your warehouse)", "—", "No Total Stock or Items tab"],
      ["My Profile", "Yes", "Your own details", "—"],
      ["Settings", "Yes", "—", "Read-only"]
    ],
    menu: [
      ["Dashboard", "Your school's home screen."],
      ["Orders", "Place and follow student orders. Invoices live here too."],
      ["Uniform Kits", "See what is in each kit and what it costs."],
      ["Inventory", "Check what is in stock."],
      ["My Profile", "Your own name and contact details."],
      ["Settings", "Organization defaults (read-only)."]
    ]
  });

  /* ---------- WAREHOUSE STAFF ---------- */
  roles.push({
    id: "warehouse-staff",
    name: "Warehouse Staff",
    icon: "📦",
    color: "ocean",
    tagline: "Receive deliveries, pack school orders and send them out.",
    who: "You work at one warehouse. You record deliveries from the Tailoring Centers, pick and pack school orders, send vans out, and see your own stock.",
    can: [
      "Record deliveries arriving from a Tailoring Center",
      "Add received stock to your warehouse (posting)",
      "Pick school orders and send vans out",
      "Print pick lists, receipts and packing lists",
      "Hand a paid order your warehouse cannot fill to a warehouse that can",
      "See your own warehouse's stock and its full movement history"
    ],
    cant: [
      "See the **other** warehouse's stock. Every screen is limited to your own site",
      "Raise or change Production Orders, or change Schools, Warehouses, Tailoring Centers or Users",
      "Enter school orders. You only reach an order through the picking queue",
      "Post stock corrections or move stock between warehouses. Those are Finance's and the leads' jobs",
      "See Uniform Kits. You never pack a kit as a kit, only its separate garments"
    ],
    sections: [
      {
        id: "dashboard",
        title: "Dashboard",
        where: "Left menu → Overview → Dashboard",
        intro: "Your home screen. It shows your warehouse's name at the top, headline numbers across the top, a **Needs Attention** panel and activity timeline on the left, and a weekly report banner, warehouse breakdown and daily orders chart on the right. Everything is limited to your own warehouse. You also have a **notification bell**.",
        shot: S("warehouse-staff/dashboard", "Warehouse dashboard with the KPI row, alerts and activity timeline"),
        tasks: [{
          title: "Read the dashboard",
          steps: [
            "Click **Dashboard** in the menu.",
            "Read the numbers across the top for the day's headlines.",
            "Check **Needs Attention** for anything that needs you to act.",
            "Scroll the timeline to see recent events at your warehouse."
          ]
        }]
      },
      {
        id: "production-orders",
        title: "Production Orders (read only)",
        where: "Left menu → Operations → Production Orders",
        intro: "The list of what has been asked of each Tailoring Center. You cannot raise a new one, because the **Create Production Order** button does not appear for you. But you can open any order to see what is still outstanding before you receive a delivery against it.",
        shot: S("warehouse-staff/production-orders", "Production Orders list, read-only view"),
        tasks: [{
          title: "Check what is still owed on an order",
          steps: [
            "Click **Production Orders** in the menu.",
            "Narrow the list by Tailoring Center, destination warehouse or status, or type a PO number or center name in the search.",
            "Click a row to open it.",
            "The **Detailed SKU Manifest Tracking** table shows for each garment: **Ordered**, **Shipped**, **Received**, **Not accounted for** and **Outstanding**.",
            "The **Receipt History Logs** on the right list every delivery recorded against this order, and whether each was posted.",
            "Click **Print Manifest** if you need a paper copy."
          ]
        }]
      },
      receiving,
      Object.assign({}, receipts, { shot: S("warehouse-staff/receipts", "Receipts list with a NOT POSTED banner warning") }),
      shipmentsPickDespatch,
      backorders,
      {
        id: "inventory",
        title: "Inventory",
        where: "Left menu → Inventory & Products → Inventory",
        intro: "You see two tabs: **Stock** (your warehouse, garment by garment) and **Items** (the garment catalogue, read-only). The all-warehouses total is for Finance and the leads.",
        shot: S("warehouse-staff/inventory", "Inventory, Stock tab for the warehouse"),
        tasks: [{
          title: "Check stock for a garment",
          steps: [
            "Click **Inventory**. It opens on **Stock**, limited to your warehouse.",
            "Narrow by level, size, active/inactive or **low stock only**, or search by SKU or description.",
            "Click a row to open its panel: **Available**, **Pick**, **Shipped** and **Minimum Quantity**.",
            "Click **Export CSV** to download the current view as a spreadsheet."
          ],
          tips: ["**Available** is what is free to use. Stock already promised to a school is not counted as available."]
        }, {
          title: "Browse the item catalogue",
          steps: [
            "Click the **Items** tab.",
            "It is read-only for you. There is no New Item or Edit button."
          ]
        }]
      },
      Object.assign({}, stockHistory, {
        intro: "Every movement of every garment at **your warehouse**: deliveries in, picks, shipments, transfers and corrections. Newest first. **Nothing here can be edited.** A wrong entry is fixed by adding an opposite one.",
        shot: S("warehouse-staff/stock-history", "Stock History ledger with the filter bar")
      }),
      profile,
      settingsReadOnly
    ],
    glance: [
      ["Dashboard", "Yes (own warehouse)", "—", "Includes notification bell"],
      ["Production Orders", "Yes (read-only)", "No", "Cannot raise or cancel"],
      ["Receiving", "—", "Yes", "Record a delivery with the wizard"],
      ["Receipts", "Yes (own warehouse)", "Post to inventory", "Can reprint any receipt"],
      ["Shipments — To Pick", "Yes (own warehouse)", "Pick, despatch", ""],
      ["Shipments — Despatched", "Yes (own warehouse)", "No", "Can reprint a packing list"],
      ["Backorders", "Yes (own warehouse)", "Transfer only", "Your only action that reaches another site"],
      ["Inventory — Stock", "Yes (own warehouse)", "No", "Export only"],
      ["Inventory — Items", "Yes", "No", "Read-only catalogue"],
      ["Stock History", "Yes (own warehouse)", "No", "Export only"],
      ["Settings", "Yes", "No", "Read-only"]
    ],
    menu: [
      ["Dashboard", "Your warehouse at a glance."],
      ["Production Orders", "What the Tailoring Centers still owe."],
      ["Receiving", "Record goods that have just arrived."],
      ["Receipts", "Deliveries already recorded."],
      ["Shipments", "Pick, pack and send school orders."],
      ["Backorders", "Paid orders you cannot fill yet."],
      ["Inventory", "What your warehouse holds."],
      ["Stock History", "Every movement of every garment."]
    ]
  });

  /* ---------- PROGRAM LEAD ---------- */
  roles.push({
    id: "program-lead",
    name: "Program Lead",
    icon: "🧭",
    color: "teal",
    tagline: "Oversee everything: orders, deliveries, stock, sites and people.",
    who: "You look across every warehouse and school. You set up the system (schools, warehouses, users), place production orders, oversee receiving and shipping, and read every report.",
    can: [
      "See every warehouse, school and report",
      "Raise, import and cancel Production Orders",
      "Record deliveries and post unposted ones",
      "Move stock between warehouses; hand backorders to another warehouse",
      "Create SKUs, items and Uniform Kits",
      "Add and edit Schools, Warehouses and Tailoring Centers",
      "Create accounts and approve sign-up requests (Users & Roles)",
      "Change organization Settings"
    ],
    cant: [
      "**Post stock corrections (adjustments).** Only Finance can. If a count is wrong, send it to Finance with the reason",
      "Place, change, release or cancel a **school order**, or confirm a school's payment or delivery. That is School Staff only"
    ],
    sections: [
      dashboardAll,
      reportsLeads,
      leadsProductionOrders,
      receiving,
      leadsOrdersRead,
      Object.assign({}, receipts, { shot: S("shared/receipts", "Receipts list with a warning banner when any are unposted") }),
      shipmentsView,
      stockTransfers,
      backorders,
      leadsInventory,
      leadsKits,
      stockHistory,
      schools,
      warehouses,
      tailoringCenters,
      users,
      profile,
      settingsLeads
    ],
    glance: [
      ["Dashboard", "Yes, all warehouses", "—", "Read-only overview"],
      ["Reports", "Yes, all categories", "—", ""],
      ["Production Orders", "Yes", "Raise, cancel (if nothing received), import", ""],
      ["Receiving", "—", "Record deliveries", ""],
      ["Orders", "Yes, every school", "No", "School Staff place and manage them"],
      ["Receipts", "Yes", "Post unposted ones", ""],
      ["Shipments", "Yes", "No on the Despatched tab", "Picking is done from To Pick"],
      ["Stock Transfers", "Yes", "Create and post", ""],
      ["Backorders", "Yes", "Transfer to another warehouse", ""],
      ["Inventory", "Yes, all tabs", "Create SKUs/items, edit, import", "Cannot post a stock count (Finance only)"],
      ["Uniform Kits", "Yes", "Create and edit", ""],
      ["Stock History", "Yes, all sites", "No", "Read-only by design"],
      ["Schools / Warehouses / Tailoring Centers", "Yes", "Add and edit", ""],
      ["Users & Roles", "Yes", "Create accounts, approve sign-ups", ""],
      ["My Profile", "Yes", "Your own only", ""],
      ["Settings", "Yes", "All tabs", ""],
      ["Inv. Adjustments", "—", "—", "Not available to this role at all"]
    ],
    menu: [
      ["Dashboard", "All warehouses at a glance."],
      ["Reports", "Every costed and operational report."],
      ["Production Orders", "What Tailoring Centers are making."],
      ["Receiving / Receipts", "Record and review deliveries."],
      ["Orders", "Read every school's orders."],
      ["Shipments", "What has gone out; the picking queue."],
      ["Stock Transfers", "Move stock between warehouses."],
      ["Backorders", "Paid orders that cannot be filled yet."],
      ["Inventory / Uniform Kits / Stock History", "Garments, kits and the movement record."],
      ["Schools / Warehouses / Tailoring Centers", "Add and edit every site."],
      ["Users & Roles", "Accounts and sign-up requests."],
      ["My Profile / Settings", "Your details; organization defaults."]
    ]
  });

  /* ---------- OPERATIONS MANAGER ---------- */
  roles.push({
    id: "operations-manager",
    name: "Operations Manager",
    icon: "⚙️",
    color: "amber",
    tagline: "Run day-to-day production orders and warehouse operations.",
    who: "You have the same access as a Program Lead. Day to day you are the person running production orders and warehouse operations.",
    can: [
      "Raise, import and cancel Production Orders (your daily screen)",
      "Record deliveries and post unposted ones",
      "Pick and despatch from the Shipments screen",
      "Move stock between your warehouses; hand backorders to another warehouse",
      "Create SKUs, items and Uniform Kits; edit minimum stock levels",
      "Add and edit Schools, Warehouses and Tailoring Centers",
      "Create accounts and approve sign-up requests",
      "Read stock-level and procurement-cost reports"
    ],
    cant: [
      "**Post stock corrections (adjustments).** Corrections, write-offs, returns and damages are Finance's alone. Pass them on with the reason",
      "Place, change or cancel a school's order, confirm a school's payment, or confirm a school's delivery. Those belong only to the school that owns the order",
      "Use **Group Orders**. It is **not in this build yet**. A production order you raise today has no group order behind it, and that is expected. Nothing is lost: group orders can be attached later from the production order's page"
    ],
    sections: [
      Object.assign({}, dashboardAll, { shot: S("shared/dashboard-all", "The dashboard with the notification bell") }),
      leadsProductionOrders,
      receiving,
      Object.assign({}, receipts, { shot: S("shared/receipts", "Receipts list with a posted / not posted filter") }),
      shipmentsPickDespatch,
      leadsOrdersRead,
      stockTransfers,
      backorders,
      leadsInventory,
      leadsKits,
      stockHistory,
      schools,
      warehouses,
      tailoringCenters,
      users,
      {
        id: "reports",
        title: "Reports",
        where: "Left menu → Overview → Reports",
        intro: "An index of report categories. A report that works is a link. One without data behind it yet is shown greyed out, with a note on hover, so the gap stays visible.",
        shot: S("shared/reports-index", "The Reports index with category cards"),
        tasks: [{
          title: "Reports you can open",
          steps: [
            "**Inventory Reports (Stock levels):** stock on hand, value, and a per-garment breakdown as of any date. Filter by SKU and export to CSV.",
            "**Procurement Costs:** what was committed to Tailoring Centers via group orders, side by side with what was actually received and counted, over any date range. Export to CSV."
          ],
          tips: ["The committed figure and the received figure are deliberately **never subtracted** from each other. They answer different questions."]
        }]
      },
      profile,
      Object.assign({}, settingsLeads, {
        tasks: [{
          title: "Change organization defaults",
          steps: [
            "Open **System Settings**.",
            "Edit the organization name, default warehouse, inventory alert thresholds and alert switches.",
            "Click **Save Settings**, or **Discard Changes** to go back to what was saved."
          ],
          warns: ["Each alert switch turns that alert on or off for **everyone**, immediately, when you save."],
          tips: ["Two fields are stored but do nothing yet (the safety buffer / auto-reorder switch, and the printing preferences). The screen says so beside each.", "**Adjustment Reason Codes** (the reasons Finance picks from) and **Sizes** are edited on their own tabs, row by row."]
        }]
      })
    ],
    glance: [
      ["Dashboard", "Yes", "—", "All warehouses, with notification bell"],
      ["Reports", "Yes", "—", "Stock levels, Procurement costs"],
      ["Group Orders", "—", "—", "Hidden in this build"],
      ["Production Orders", "Yes", "Create, cancel", "Your daily screen"],
      ["Receiving", "Yes", "Record deliveries", ""],
      ["Receipts", "Yes", "Post unposted ones", ""],
      ["Shipments", "Yes", "Pick, despatch", ""],
      ["Orders", "Yes (read only)", "No", "Place / release / confirm is School Staff only"],
      ["Inv. Adjustments", "No", "No", "Finance only"],
      ["Stock Transfers", "Yes", "Create, post", ""],
      ["Backorders", "Yes", "Transfer to another warehouse", ""],
      ["Inventory", "Yes (all sites)", "Create SKU/item, edit minimums", ""],
      ["Uniform Kits", "Yes", "Create", ""],
      ["Stock History", "Yes (all sites)", "No", "Read-only record"],
      ["Schools / Warehouses / Tailoring Centers", "Yes", "Add, edit", ""],
      ["Users & Roles", "Yes", "Add, approve requests", ""],
      ["My Profile", "Yes", "Own details only", ""],
      ["Settings", "Yes", "Yes", "Two fields are stored-only"]
    ],
    menu: [
      ["Dashboard", "All warehouses at a glance."],
      ["Reports", "Stock levels and procurement costs."],
      ["Production Orders", "Your daily screen."],
      ["Receiving / Receipts", "Record and review deliveries."],
      ["Shipments", "Pick, despatch, history."],
      ["Orders", "Read every school's orders."],
      ["Stock Transfers / Backorders", "Move stock; unstick paid orders."],
      ["Inventory / Uniform Kits / Stock History", "Garments, kits and the movement record."],
      ["Schools / Warehouses / Tailoring Centers", "Add and edit sites."],
      ["Users & Roles", "Accounts and sign-up requests."],
      ["My Profile / Settings", "Your details; organization defaults."]
    ]
  });

  /* ---------- FINANCE ---------- */
  roles.push({
    id: "finance",
    name: "Finance",
    icon: "💰",
    color: "rose",
    tagline: "Post stock corrections and read the costed reports.",
    who: "You post every kind of inventory adjustment with a reason code, and read the costed reports across all locations.",
    can: [
      "Post stock corrections, returns, damage write-offs and reversals (Inv. Adjustments is **your** screen)",
      "Record stock moving between two warehouses",
      "Read every costed report: stock value, procurement costs, adjustment costs, price lists",
      "Read production orders, school orders, kits and the full stock record",
      "Hand a backorder to a warehouse that can fill it"
    ],
    cant: [
      "Enter production orders, deliveries (Receiving, Receipts), school orders or shipments",
      "Change master data: Schools, Warehouses, Tailoring Centers or Users & Roles",
      "See packing lists (they are for the leads and warehouse)",
      "Use **Group Orders**. It is not in this build yet. When it returns you will be able to read it, not create or cancel one"
    ],
    sections: [
      Object.assign({}, dashboardAll, { intro: "Your landing screen after signing in. It shows activity across every warehouse, since your role is not tied to one site.", bullets: undefined, shot: S("shared/dashboard-all", "The Finance dashboard overview") }),
      {
        id: "reports",
        title: "Reports",
        where: "Left menu → Overview → Reports",
        intro: "The Reports page has four category cards: **Inventory Reports**, **Operations Reports**, **Sales & Schools Reports** and **Pricing Reports**. You see Inventory, Sales & Schools and Pricing. You do **not** see Operations Reports, but its one working report, *Procurement Costs*, is still reachable through the Pricing card. Rows that are plain text rather than blue links are reports that are planned but cannot be answered yet. Only a blue link opens a screen.",
        shot: S("shared/reports-index-finance", "Reports index with the category cards"),
        tasks: [
          {
            title: "Run the Inventory (stock levels) report",
            shot: S("finance/report-stock-levels", "The stock levels report: filter bar, four summary figures, chart and SKU table"),
            steps: [
              "On the Reports page, find the **Inventory Reports** card and click **View Report**.",
              "You land on a stock levels report: a filter bar (as-of date, SKU search), four summary figures, a category chart and the full table.",
              "Search by SKU number or description, or change the **as-of date** to see stock as it stood on a past day.",
              "Click **Export CSV** to download exactly the rows on screen."
            ],
            tips: ["Inside the Inventory card, only **Adjustment Costs** is itself a separate screen. The other rows describe data this stock levels screen already shows."]
          },
          {
            title: "Run the Adjustment Costs report",
            shot: S("finance/report-adjustment-costs", "The Adjustment Costs report table by reason code"),
            steps: [
              "On the Reports page, click the **Adjustment Costs** row under Inventory Reports (or open it from the Inv. Adjustments screen).",
              "Set a **From** and **To** date. It opens with no limits, so you see everything until you narrow it.",
              "Optionally pick one **Warehouse**, or leave *All warehouses*.",
              "Read the table: one row per reason code, with how many adjustments, the net units moved and the net value. Figures are signed the way the stock record is. A damage is negative and a return is positive, so the rows add up to one net figure.",
              "Click **Export CSV**."
            ],
            tips: ["This report is read from the posted stock record, so a draft that never posted correctly never appears in it."]
          },
          {
            title: "Run the Procurement Costs report",
            shot: S("finance/report-procurement-costs", "Procurement Costs: Committed and Received tables side by side"),
            steps: [
              "On the Reports page, open the **Pricing Reports** card and click **Unit Production Cost Index**.",
              "Set a **From** and **To** date, or leave both empty for everything.",
              "Tick **Include cancelled orders** if you want withdrawn group orders counted. By default they are left out.",
              "Read the two tables side by side: **Committed** (what was raised on group orders, priced on the day it was agreed) and **Received** (what the centers actually delivered, priced at what was counted in).",
              "Click **Export CSV**."
            ],
            tips: ["The two figures are **never subtracted** from each other. They measure different things over the same period."]
          },
          {
            title: "View the Price Lists",
            shot: S("finance/report-price-lists", "The Price Lists report with the List and Priced on controls"),
            steps: [
              "On the Reports page, open the **Pricing Reports** card and click **View Report** (or the **School Direct Price Sheets** row).",
              "Choose a **List**: Primary School or High School.",
              "Choose a **Priced on** date. A price list is a snapshot in time. Use this to reprint an old invoice's price list or check what a school was quoted before a price changed.",
              "Read the garment table, then the Uniform Kits table below it.",
              "Click **Export CSV**."
            ],
            tips: ["If a banner says items or kits are missing from the list, they have **no price on the date you chose**. They are left off rather than shown at zero."]
          }
        ]
      },
      {
        id: "production-orders",
        title: "Production Orders (read only)",
        where: "Left menu → Operations → Production Orders",
        intro: "Read what every Tailoring Center has been asked to make. Use the filters to narrow by center, warehouse or status, or search by order number. There is no **Create Production Order** button for you. That is the leads' action.",
        shot: S("finance/production-orders", "The Production Orders queue")
      },
      {
        id: "orders",
        title: "Orders (read only)",
        where: "Left menu → Operations → Orders",
        intro: "Read every school order across every school. The tabs group them by status (**Hold**, **In Progress**, **Shipped**, **All Orders**). Use the filter row for school, status or date. There is no **New Student Order** button. That belongs to School Staff.",
        shot: S("finance/orders", "The school orders list with tabs")
      },
      {
        id: "adjustments",
        title: "Inv. Adjustments — your main screen",
        where: "Left menu → Operations → Inv. Adjustments",
        intro: "The full history of every stock figure that was changed **without** a physical event behind it: a correction, a return, a loss, a damage write-off. Nothing on this list is ever edited or deleted. A mistake is fixed by posting the **opposite** entry. At the top is a tab bar with **Adjustments** and **Warehouse Transfers**.",
        shot: S("finance/adjustments-list", "The Inv. Adjustments list with the New Adjustment button and the two tabs"),
        tasks: [
          {
            title: "Post a correction (the count does not match the system)",
            shot: S("finance/adjustment-correction", "The New Adjustment form on Inventory Correction, with System Logged Stock and Physical Count filled"),
            steps: [
              "Click **New Adjustment**.",
              "Leave the type on **Inventory Correction**. It is selected by default.",
              "Choose the **SKU (Select Uniform Item)**.",
              "Choose or confirm the **Active Warehouse Location**. It is locked if you only have one site.",
              "Read **System Logged Stock**. This is what the system thinks is on the shelf, including anything reserved for an unshipped order.",
              "In **Physical Count Verified**, type what was actually counted.",
              "Read **Net Difference** and **Required Adjustment**. The system works these out. You never choose a direction or do the subtraction.",
              "Set **Counted on** if the count happened earlier than today. A count sheet done on Friday and typed in on Monday should be dated Friday.",
              "Add a note if you want one.",
              "Click **Post Adjustment**."
            ]
          },
          {
            title: "Post a return, a loss, or a damage write-off",
            shot: S("finance/adjustment-return-loss-damage", "The New Adjustment form on a Damaged adjustment showing the orange warning banner"),
            steps: [
              "Click **New Adjustment**.",
              "Pick the card for **Return**, **Pick Up/Loss** or **Damaged**.",
              "Choose the **SKU** and confirm the **Active Warehouse Location**.",
              "Choose a **Primary Adjustment Reason**. This is the specific reason, and it decides whether the quantity is added to stock or taken away.",
              "Type **Units Affected**.",
              "Read **Effect on Stock** and **Stock Afterwards**.",
              "Write a note. For **Pick Up/Loss** and **Damaged** a note is **required**, a full sentence and not a single word. It is all an auditor will have.",
              "If the orange warning banner appears, read it. It says in plain words exactly what will happen, to which garment, at which warehouse, permanently.",
              "Click **Post Adjustment**."
            ],
            tips: ["If the system says there is no active reason code for that type, a Program Lead must add one first (Settings → Adjustment Reason Codes)."]
          },
          {
            title: "Reverse a posted adjustment",
            steps: [
              "Click the adjustment's number to open it.",
              "If it can be reversed (posted, not itself a reversal, and not already reversed), you will see **Reverse this adjustment** in the footer.",
              "Confirm."
            ],
            warns: ["This writes a second permanent entry moving the same quantity the other way. Neither entry is deleted. Both stay on record, and the new one says which it undid."]
          },
          {
            title: "Finish a draft that did not go through",
            steps: [
              "Sometimes an adjustment is written down but fails to post. It shows a **DRAFT** badge.",
              "Click its number to open it, then click **Post to the ledger**."
            ]
          },
          {
            title: "Export the adjustment history",
            steps: [
              "Click **Export CSV** on the Inv. Adjustments screen."
            ],
            tips: ["It exports the **whole period** your date filter covers, not just the page on screen. It ignores the search box and the type tabs, which only narrow what you are looking at."]
          }
        ]
      },
      {
        id: "stock-transfers",
        title: "Stock Transfers (via Inv. Adjustments)",
        where: "Left menu → Operations → Inv. Adjustments → Warehouse Transfers tab",
        intro: "There is **no separate menu item** for this. Reach it through the **Warehouse Transfers** tab on the Inv. Adjustments screen. It is stock moving between two of AsOne's own warehouses. No money moves, because AsOne owns the stock at both ends. A transfer only changes where it sits.",
        shot: S("finance/warehouse-transfers-tab", "The Warehouse Transfers tab inside Inv. Adjustments"),
        tasks: [
          {
            title: "Record a single-garment transfer (quick way)",
            steps: [
              "On the Inv. Adjustments screen, click **New Adjustment**.",
              "Pick the **Warehouse Transfer** card.",
              "Choose the **Source Warehouse** and the **Destination Warehouse**. They must be different.",
              "Choose the **SKU** and how many **Units to Move**.",
              "Optionally pick a reason.",
              "Click **Post Transfer**."
            ]
          },
          {
            title: "Record a transfer with several garments",
            steps: [
              "Open the **Warehouse Transfers** tab and click **New Transfer**.",
              "Choose the **Source Warehouse** and **Destination Warehouse**.",
              "Click **Add Product SKU** for each item, choosing a garment and a quantity. A garment can only appear once per transfer.",
              "Add a reason or dispatch note if useful.",
              "Click **Submit Transfer**. It is saved as **PREPARED** and nothing has moved yet.",
              "Open the transfer from the list and click **Post to the ledger** to actually move the stock."
            ],
            tips: ["There is no separate approval step. Whoever prepared it may also post it."]
          },
          {
            title: "Read the transfer history",
            steps: [
              "The tab shows three figures (**Awaiting Posting**, **Posted**, **Units Moved**) over your chosen dates, then every transfer with its source, destination, items and status (PREPARED or POSTED).",
              "Click a row to see its full line breakdown."
            ]
          }
        ]
      },
      Object.assign({}, backorders, { shot: S("shared/backorders", "Backorders queue with shortfalls") }),
      {
        id: "inventory",
        title: "Inventory",
        where: "Left menu → Inventory & Products → Inventory",
        intro: "Three tabs: **Stock**, **Total Stock** and **Items**.",
        shot: S("shared/inventory", "Inventory, Stock tab"),
        tasks: [
          {
            title: "Stock tab: stock at each warehouse",
            steps: [
              "Use the warehouse dropdown in the top bar to switch sites, or choose *All warehouses* to see every site's rows. A garment held at two sites appears twice, once per site."
            ]
          },
          {
            title: "Total Stock tab: all warehouses added together",
            steps: [
              "One row per garment with every warehouse added up, so nothing looks duplicated.",
              "Filter by school level, size and active status, or search by SKU or description.",
              "The footer totals units and value across **everything matching your filter**, not just the page on screen."
            ]
          },
          {
            title: "Items tab: garments and price history",
            steps: [
              "You can read it. Editing, pricing and retiring an item is the leads' job, so you will not see those controls."
            ]
          }
        ],
        tips: ["You can post a **New Adjustment** straight from a garment's detail panel on the Stock tab. It opens the same form, already filled with that garment and warehouse."]
      },
      Object.assign({}, uniformKitsBrowse, {
        intro: "Read the kit catalogue, as cards. Each shows what is in the kit and its price (the total of its garments at today's price, since a kit never has a price of its own). No warehouse stocks a kit directly. The moment a school orders one it becomes its separate garments.",
        shot: S("finance/kits", "The Uniform Kits catalogue, card grid"),
        tasks: undefined
      }),
      Object.assign({}, stockHistory, {
        intro: "The full record of every receipt, pick, shipment, transfer and adjustment, across every warehouse, newest first. This answers a different question from Inv. Adjustments. That screen says *what Finance changed and why*. This one says *where did these units go*, including movements that have a physical document behind them. Nothing here can be edited.",
        shot: S("finance/stock-history", "Stock History ledger table")
      }),
      {
        id: "settings",
        title: "Settings",
        where: "Left menu → Profile & Account → Settings",
        intro: "You can **read, but not edit**, the **Reason Codes** table (the codes behind every adjustment, including which direction each moves stock) and the **Sizes** table (the master list every garment is built from). You can also read organization-wide settings. Editing is the leads' job.",
        shot: S("finance/settings-reason-codes", "Settings, Reason Codes tab")
      },
      profile
    ],
    glance: [
      ["Dashboard", "Yes", "—", "All warehouses"],
      ["Reports (Inventory, Sales & Schools, Pricing)", "Yes", "—", "Operations card hidden; its one working report is reachable via Pricing"],
      ["Production Orders", "Yes", "No", "Read-only"],
      ["Orders", "Yes", "No", "Read-only, every school"],
      ["Inv. Adjustments", "Yes", "Post and reverse", "Never edit or delete"],
      ["Stock Transfers", "Yes", "Yes", "Via a tab on Inv. Adjustments"],
      ["Backorders", "Yes", "Transfer only", ""],
      ["Inventory (Stock / Total Stock / Items)", "Yes", "No", "Items read-only. Adjustments start from here too"],
      ["Uniform Kits", "Yes", "No", "Read-only"],
      ["Stock History", "Yes", "No", "Full record, every site"],
      ["Reason Codes / Sizes (Settings)", "Yes", "No", "Leads maintain them"],
      ["Receiving / Receipts / Shipments", "No", "No", "Warehouse only"],
      ["Schools / Warehouses / Tailoring Centers", "No", "No", "Leads only"],
      ["Users & Roles", "No", "No", "Leads only"],
      ["My Profile", "Yes", "Own profile only", ""],
      ["Group Orders", "Not in this build", "—", "Hidden until after launch"]
    ],
    menu: [
      ["Dashboard", "All warehouses at a glance."],
      ["Reports", "Stock value, procurement costs, adjustment costs, price lists."],
      ["Production Orders / Orders", "Read-only lists."],
      ["Inv. Adjustments", "Your main screen. Warehouse Transfers is a tab here."],
      ["Backorders", "Paid orders that cannot be filled yet."],
      ["Inventory / Uniform Kits / Stock History", "Garments, kits and the movement record."],
      ["My Profile / Settings", "Your details; read-only reason codes and sizes."]
    ]
  });

  /* ---------------------------------------------------------------------
     GETTING-STARTED PAGES (everyone)
     --------------------------------------------------------------------- */

  var start = {
    big: {
      title: "How AsOne works: the big picture",
      intro: "AsOne follows school uniforms from the moment a Tailoring Center is asked to make them until a school confirms they arrived. Every person has one part of the journey.",
      steps: [
        { n: "1", t: "Ask for garments", d: "A lead raises a **Production Order**: please make these garments and send them to this warehouse.", who: "Program Lead / Operations Manager" },
        { n: "2", t: "Count them in", d: "When the van arrives, the warehouse counts the garments and records the delivery in **Receiving**. Stock goes up.", who: "Warehouse Staff" },
        { n: "3", t: "A school orders", d: "School Staff place a **student order** (by kit or item) and an invoice is created.", who: "School Staff" },
        { n: "4", t: "Parent pays", d: "School Staff type the payment receipt number and click **Release for Picking**.", who: "School Staff" },
        { n: "5", t: "Pack and send", d: "The warehouse **picks** the order, packs it, and **despatches** (sends) the van.", who: "Warehouse Staff" },
        { n: "6", t: "Parcel arrives", d: "School Staff click **Confirm Delivery Received**. The order is **Completed**.", who: "School Staff" }
      ],
      side: "Finance watches the stock and posts corrections when a count does not match. Leads keep the schools, warehouses, people and prices up to date."
    },
    signin: {
      id: "sign-in",
      title: "Signing in",
      intro: "You need a web browser (Chrome, Edge or Safari) and the email address and password your lead gave you. There is nothing to install.",
      steps: [
        { t: "Open **{URL}** in your web browser.", shot: S("shared/signin", "The sign-in page") },
        "Type your **email address** and your **password**.",
        "Click **Sign in**.",
        { t: "**First time in?** You are asked to set a new password. Choose one only you know.", shot: S("shared/change-password", "The 'set a new password' screen") }
      ],
      tips: ["Your **email address** is your username.", "If you do not have an account, ask a Program Lead or Operations Manager to create one. If the sign-in page offers a way to ask for access, a lead will approve your request.", "If you are sent back to the sign-in page while working, your session timed out. Sign in again. Nothing you saved is lost."]
    },
    menu: {
      id: "menu",
      title: "The menu down the left",
      intro: "Everything starts from the dark menu on the left of the screen. Click an item to open that screen. The menu items you see depend on your job.",
      shot: S("shared/menu-overview", "The full left menu with all groups expanded (use a lead's account if you can)"),
      groups: [
        ["Overview", "Dashboard, Reports"],
        ["Operations", "Production Orders, Receiving, Receipts, Orders, Shipments, Stock Transfers, Backorders, Inv. Adjustments"],
        ["Inventory & Products", "Inventory, Uniform Kits, Stock History"],
        ["Locations", "Schools, Warehouses, Tailoring Centers"],
        ["Profile & Account", "My Profile, Users & Roles, Settings"]
      ],
      tips: ["If a menu item is not on your screen, **your job does not need it**. That is normal and nothing is wrong.", "Each role's guide shows its own menu. Pick your role on the [home page](#/)."]
    },
    basics: {
      id: "basics",
      title: "Things that work the same everywhere",
      items: [
        ["Click anywhere on a row", "In most lists, clicking a row opens that item's full details."],
        ["Search box and filters", "Type in the search box or use the dropdowns above a list to narrow it down. Clear them to see everything again."],
        ["Tabs", "Some screens have tabs along the top (like **Hold / In Progress / Shipped**). Click a tab to switch the view."],
        ["Grey button", "A grey button that will not click means something is not filled in yet. Look for a message near the button. It says what is missing."],
        ["Red message", "A red message means the system **refused to save and nothing was changed**. Read it. It says what to do."],
        ["Export CSV", "Downloads the list as a spreadsheet you can open in Excel."],
        ["Print", "Print buttons open a clean page. Choose your printer, or choose *Save as PDF*."],
        ["Confirm boxes", "Before anything permanent, the system asks you to confirm. Read it before you say yes."]
      ],
      tips: ["**Nothing you record is ever deleted.** If you record a wrong figure, do not record it again. Tell your supervisor. A correction is made that keeps both the mistake and the fix on record."]
    },
    words: [
      ["Production Order", "An instruction to one Tailoring Center to make garments for one warehouse. Numbered like PO-100024."],
      ["Tailoring Center", "A workshop that makes the garments."],
      ["SKU", "One exact garment: the item, its size and its colour together. A white shirt size XS is a different SKU from size S."],
      ["Kit", "A ready-made bundle of garments a school can order as one line. It has no price of its own. It is the total of its garments."],
      ["Ordered", "How many were asked for."],
      ["Received", "How many were counted in."],
      ["Outstanding", "Ordered, less what has arrived. What is still owed."],
      ["Packing list", "The paper the driver brings, listing what was loaded on the van."],
      ["Receipt", "The record of one delivery arriving."],
      ["Posted", "A receipt (or adjustment or transfer) is finalised and the stock has been added or changed. **Posting cannot be undone.**"],
      ["Prepared", "Saved, but nothing has moved yet."],
      ["Part delivery", "The center sent some now and will send the rest later. **Not** a problem."],
      ["Shortage", "Fewer garments arrived than the paper said were sent. Something went missing."],
      ["More than declared", "More garments arrived than the packing list says. The paperwork and the van disagree."],
      ["Available", "Stock that is free to use and not already promised to a school."],
      ["Agreed Price", "A price negotiated with a center. Leave it empty to use the normal price list."],
      ["Hold", "A school order that has been placed but **not yet paid for**."],
      ["Released", "Payment confirmed. The warehouse can now pack the order."],
      ["Picked", "The warehouse has gathered and reserved the garments for the order."],
      ["Despatch / Despatched", "Send out / sent out. A *van* is a group of picked orders going to one school."],
      ["Backorder", "A paid order that cannot be packed yet because a garment is short."],
      ["Adjustment", "A change to a stock figure with no delivery or shipment behind it (a correction, return, loss or damage). Only Finance posts these."],
      ["Stock Transfer", "Moving garments from one warehouse to another."],
      ["Reason code", "The list of reasons Finance picks from when posting an adjustment."]
    ],
    trouble: [
      ["*Packing list … was already recorded against …*", "That delivery is already in the system. Check the paper. If this really is a second delivery, use its own packing list number."],
      ["*The order was not created.*", "The sentence after it says why. Fix that and click **Create Order** again."],
      ["A button is grey and will not click", "Something is not filled in. The grey bar near the button says what."],
      ["*Everything on this order has already been received*", "Nothing is owed on that order. Check you picked the right one."],
      ["*… is not in the catalogue* (when importing)", "The garments have not been imported yet, or the SKU is mistyped. Fix the spreadsheet and check the file again."],
      ["You are sent back to the sign-in page", "Your session timed out. Sign in again. Nothing you saved is lost."],
      ["A menu item is missing", "Your job does not need it. That is normal."],
      ["*No active reason code for that type* (Finance)", "A Program Lead needs to add one under Settings → Adjustment Reason Codes."]
    ],
    stuck: "Write down three things: the **production order number**, the **packing list number** (if there is one), and **what the screen said**. Take a screenshot if you can. Those are enough for your supervisor to find the problem."
  };

  return {
    site: {
      name: "AsOne Logistics",
      url: "https://logistics.asoneministries.org",
      urlLabel: "logistics.asoneministries.org"
    },
    roles: roles,
    start: start
  };
})();
