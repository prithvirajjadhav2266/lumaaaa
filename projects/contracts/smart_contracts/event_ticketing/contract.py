from algopy import (
    ARC4Contract,
    Asset,
    Global,
    Txn,
    UInt64,
    gtxn,
    itxn,
    arc4,
    String,
    op,
    Account,
)


class EventTicketing(ARC4Contract):
    """
    Event Ticketing Smart Contract on Algorand
    Manages event creation, ticket minting (as ASA), and ticket sales
    """

    def __init__(self) -> None:
        # Event details
        self.event_name = String("")
        self.event_date = String("")
        self.venue = String("")
        self.ticket_price = UInt64(0)
        self.total_supply = UInt64(0)
        self.organizer = Account()
        self.ticket_asset_id = UInt64(0)
        self.tickets_sold = UInt64(0)
        self.organizer_type = String("")  # "organization", "college", "individual"
        self.is_initialized = False

    @arc4.abimethod(create="require")
    def create_event(
        self,
        event_name: arc4.String,
        event_date: arc4.String,
        venue: arc4.String,
        ticket_price: arc4.UInt64,
        total_supply: arc4.UInt64,
        organizer_type: arc4.String,
    ) -> arc4.UInt64:
        """
        Create a new event and mint tickets as ASA
        
        Args:
            event_name: Name of the event
            event_date: Date of the event
            venue: Venue location
            ticket_price: Price per ticket in microALGOs
            total_supply: Total number of tickets
            organizer_type: Type of organizer (organization/college/individual)
        
        Returns:
            Asset ID of the created ticket ASA
        """
        # Ensure minimum ticket price to cover transaction fees
        # Minimum 0.1 ALGO (100,000 microALGOs) to handle fees properly
        assert ticket_price.native >= 100_000, "Ticket price must be at least 0.1 ALGO"
        assert total_supply.native > 0, "Total supply must be greater than 0"
        
        # Store event details
        self.event_name = event_name.native
        self.event_date = event_date.native
        self.venue = venue.native
        self.ticket_price = ticket_price.native
        self.total_supply = total_supply.native
        self.organizer = Txn.sender
        self.organizer_type = organizer_type.native
        self.tickets_sold = UInt64(0)
        self.is_initialized = True

        # Create ASA for tickets
        # Each ticket is 1 unit of this ASA
        ticket_asset = itxn.AssetConfig(
            total=self.total_supply,
            decimals=0,  # Tickets are whole units
            default_frozen=False,
            unit_name=arc4.String("TKT").native,
            asset_name=event_name.native,
            manager=Global.current_application_address,
            reserve=Global.current_application_address,
            freeze=Global.current_application_address,
            clawback=Global.current_application_address,
            fee=0,
        ).submit()

        self.ticket_asset_id = ticket_asset.created_asset.id

        return arc4.UInt64(self.ticket_asset_id)

    @arc4.abimethod
    def buy_ticket(
        self, 
        payment: gtxn.PaymentTransaction,
        ticket_asset: Asset,
    ) -> arc4.String:
        """
        Buy a ticket for the event
        
        Args:
            payment: Payment transaction with ticket price
            ticket_asset: The ticket ASA to receive
        
        Returns:
            Transaction ID of the ticket transfer
        """
        assert self.is_initialized, "Event not initialized"
        assert ticket_asset.id == self.ticket_asset_id, "Invalid ticket asset"
        assert self.tickets_sold < self.total_supply, "All tickets sold out"
        
        # Verify payment amount (must be exact ticket price + fees)
        # Add 1000 microALGOs for inner transaction fee
        required_payment = self.ticket_price + 1_000
        assert payment.amount >= required_payment, "Insufficient payment"
        assert payment.receiver == Global.current_application_address, "Invalid payment receiver"
        
        # Transfer ticket (ASA) to buyer
        itxn.AssetTransfer(
            xfer_asset=ticket_asset,
            asset_receiver=Txn.sender,
            asset_amount=1,
            fee=0,
        ).submit()

        # Increment tickets sold
        self.tickets_sold += 1

        # Send payment to organizer (minus fees)
        payout_amount = payment.amount - 1_000  # Keep 1000 microALGOs for fees
        itxn.Payment(
            receiver=self.organizer,
            amount=payout_amount,
            fee=0,
        ).submit()

        return arc4.String("Ticket purchased successfully")

    @arc4.abimethod(readonly=True)
    def get_event_info(self) -> tuple[
        arc4.String,  # event_name
        arc4.String,  # event_date
        arc4.String,  # venue
        arc4.UInt64,  # ticket_price
        arc4.UInt64,  # total_supply
        arc4.UInt64,  # tickets_sold
        arc4.UInt64,  # ticket_asset_id
        arc4.String,  # organizer_type
    ]:
        """Get event information"""
        return (
            arc4.String(self.event_name),
            arc4.String(self.event_date),
            arc4.String(self.venue),
            arc4.UInt64(self.ticket_price),
            arc4.UInt64(self.total_supply),
            arc4.UInt64(self.tickets_sold),
            arc4.UInt64(self.ticket_asset_id),
            arc4.String(self.organizer_type),
        )

    @arc4.abimethod(readonly=True)
    def get_tickets_remaining(self) -> arc4.UInt64:
        """Get number of tickets remaining"""
        return arc4.UInt64(self.total_supply - self.tickets_sold)

    @arc4.abimethod
    def opt_in_to_asset(self, ticket_asset: Asset) -> arc4.String:
        """
        Allow the contract to opt-in to receive the ticket asset back
        This is needed for the contract to hold tickets
        """
        assert ticket_asset.id == self.ticket_asset_id, "Invalid ticket asset"
        
        itxn.AssetTransfer(
            xfer_asset=ticket_asset,
            asset_receiver=Global.current_application_address,
            asset_amount=0,
            fee=0,
        ).submit()

        return arc4.String("Contract opted in to asset")
