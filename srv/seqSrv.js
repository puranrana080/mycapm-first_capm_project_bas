import cds from "@sap/cds";
import  SequenceHelper from "./lib/SequenceHelper.js";

export default cds.service.impl(async (service) => {
	const db = await cds.connect.to("db");
	const { EVENTS } = service.entities;

	service.before("CREATE", EVENTS, async (context) => {
		const productId = new SequenceHelper({
			db: db,
			sequence: "SEQ_EVENT_ID",
			table: "EVENTS",
			field: "ID"
		});

		context.data.ID = await productId.getNextNumber();
	});
});
