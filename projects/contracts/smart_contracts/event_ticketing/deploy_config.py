import logging
import algokit_utils
from algopy_testing import AlgopyTestContext, algopy_testing_context

from smart_contracts.event_ticketing.contract import EventTicketing

logger = logging.getLogger(__name__)


# define deployment behaviour based on supplied app spec
def deploy(
    app_client: algokit_utils.ApplicationClient,
    deployer: algokit_utils.Account,
    app_spec: algokit_utils.ApplicationSpecification,
) -> None:
    logger.info("Deploying Event Ticketing smart contract")
    
    app_client.deploy(
        on_schema_break=algokit_utils.OnSchemaBreak.ReplaceApp,
        on_update=algokit_utils.OnUpdate.UpdateApp,
        allow_delete=True,
        allow_update=True,
    )
    
    logger.info(f"Event Ticketing app deployed with ID: {app_client.app_id}")
