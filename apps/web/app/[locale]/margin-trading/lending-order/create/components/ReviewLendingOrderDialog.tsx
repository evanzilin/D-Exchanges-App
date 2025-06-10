import Preloader from "@repo/ui/preloader";
import Tooltip from "@repo/ui/tooltip";
import clsx from "clsx";
import Image from "next/image";
import { useTranslations } from "next-intl";
import React, { PropsWithChildren, useEffect, useMemo } from "react";
import { Address } from "viem";

import LendingOrderDetailsRow from "@/app/[locale]/margin-trading/lending-order/create/components/LendingOrderDetailsRow";
import useCreateOrder from "@/app/[locale]/margin-trading/lending-order/create/hooks/useCreateOrder";
import {
  CreateOrderStatus,
  useCreateOrderStatusStore,
} from "@/app/[locale]/margin-trading/lending-order/create/stores/useCreateOrderStatusStore";
import DialogHeader from "@/components/atoms/DialogHeader";
import DrawerDialog from "@/components/atoms/DrawerDialog";
import Input from "@/components/atoms/Input";
import Svg from "@/components/atoms/Svg";
import Badge, { BadgeVariant } from "@/components/badges/Badge";
import Button, { ButtonColor, ButtonSize } from "@/components/buttons/Button";
import IconButton from "@/components/buttons/IconButton";
import { clsxMerge } from "@/functions/clsxMerge";
import getExplorerLink, { ExplorerLinkType } from "@/functions/getExplorerLink";
import useCurrentChainId from "@/hooks/useCurrentChainId";
import { Standard } from "@/sdk_bi/standard";

function DepositRow({ status, hash }: { status: CreateOrderStatus; hash?: Address | undefined }) {
  const t = useTranslations("Swap");
  const chainId = useCurrentChainId();

  const text = useMemo(() => {
    switch (status) {
      case CreateOrderStatus.ERROR_DEPOSIT:
        return "Failed to deposit funds";
      case CreateOrderStatus.LOADING_DEPOSIT:
        return "Depositing funds";
      case CreateOrderStatus.SUCCESS:
        return "Funds successfully deposited";
      default:
        return "Deposit funds";
    }
  }, [status]);

  const icon = useMemo(() => {
    switch (status) {
      case CreateOrderStatus.ERROR_DEPOSIT:
        return <Svg className="text-red-light" iconName="warning" size={20} />;
      case CreateOrderStatus.LOADING_DEPOSIT:
        return <Preloader size={20} />;
      case CreateOrderStatus.PENDING_DEPOSIT:
        return (
          <>
            <Preloader type="linear" />
            <span className="text-secondary-text text-14">{t("proceed_in_your_wallet")}</span>
          </>
        );
      case CreateOrderStatus.SUCCESS:
        return <Svg className="text-green" iconName="done" size={20} />;
      default:
        return null;
    }
  }, [status, t]);

  return (
    <div className={clsx("grid grid-cols-[32px_auto_1fr] gap-2 h-10 ")}>
      <div className="flex items-center h-full">
        <div
          className={clsxMerge(
            "p-1 rounded-full h-8 w-8",
            "bg-green-bg",
            status === CreateOrderStatus.ERROR_DEPOSIT && "bg-red-bg",
          )}
        >
          <Svg
            className={clsxMerge(
              "text-green",
              status === CreateOrderStatus.ERROR_DEPOSIT && "text-red-light",
            )}
            iconName="deposit"
          />
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <span
          className={clsx(
            status === CreateOrderStatus.SUCCESS ? "text-secondary-text text-14" : "text-14",
            status === CreateOrderStatus.SUCCESS && "text-primary-text",
          )}
        >
          {text}
        </span>
      </div>
      <div className="flex items-center gap-2 justify-end">
        {hash && (
          <a target="_blank" href={getExplorerLink(ExplorerLinkType.TRANSACTION, hash, chainId)}>
            <IconButton iconName="forward" />
          </a>
        )}
        {icon}
      </div>
    </div>
  );
}

function ConfirmOrderRow({
  status,
  hash,
}: {
  status: CreateOrderStatus;
  hash?: Address | undefined;
}) {
  const t = useTranslations("Swap");
  const chainId = useCurrentChainId();

  const text = useMemo(() => {
    switch (status) {
      case CreateOrderStatus.INITIAL:
        return "Confirm lending order";
      case CreateOrderStatus.ERROR_CONFIRM_ORDER:
        return "Failed to unwrap WETH";
      case CreateOrderStatus.LOADING_CONFIRM_ORDER:
        return "Unwrapping WETH";
      case CreateOrderStatus.PENDING_CONFIRM_ORDER:
        return "Unwrap WETH to ETH";
      case CreateOrderStatus.SUCCESS:
        return "Unwrapped WETH to ETH";
      default:
        return "Unwrap WETH to ETH";
    }
  }, [status]);

  const isDisabled = useMemo(() => {
    return (
      status === CreateOrderStatus.PENDING_CONFIRM_ORDER ||
      status === CreateOrderStatus.INITIAL ||
      status === CreateOrderStatus.LOADING_CONFIRM_ORDER ||
      status === CreateOrderStatus.ERROR_CONFIRM_ORDER ||
      status === CreateOrderStatus.SUCCESS
    );
  }, [status]);

  const icon = useMemo(() => {
    switch (status) {
      case CreateOrderStatus.ERROR_CONFIRM_ORDER:
        return <Svg className="text-red-light" iconName="warning" size={20} />;
      case CreateOrderStatus.LOADING_CONFIRM_ORDER:
        return <Preloader size={20} />;
      case CreateOrderStatus.PENDING_CONFIRM_ORDER:
        return (
          <>
            <Preloader type="linear" />
            <span className="text-secondary-text text-14">{t("proceed_in_your_wallet")}</span>
          </>
        );
      case CreateOrderStatus.SUCCESS:
        return <Svg className="text-green" iconName="done" size={20} />;
      default:
        return null;
    }
  }, [status, t]);

  return (
    <div className="grid grid-cols-[32px_auto_1fr] gap-2 h-10">
      <div className="flex items-center h-full">
        <div
          className={clsxMerge(
            "p-1 rounded-full h-8 w-8",
            isDisabled ? "bg-tertiary-bg" : "bg-green-bg",
            status === CreateOrderStatus.ERROR_CONFIRM_ORDER && "bg-red-bg",
          )}
        >
          <Svg
            className={clsxMerge(
              "rotate-90",
              isDisabled ? "text-tertiary-text" : "text-green",
              status === CreateOrderStatus.ERROR_CONFIRM_ORDER && "text-red-light",
            )}
            iconName="swap"
          />
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <span className={clsx("text-14", isDisabled ? "text-tertiary-text" : "text-primary-text")}>
          {text}
        </span>
      </div>
      <div className="flex items-center gap-2 justify-end">
        {hash && (
          <a target="_blank" href={getExplorerLink(ExplorerLinkType.TRANSACTION, hash, chainId)}>
            <IconButton iconName="forward" />
          </a>
        )}
        {icon}
      </div>
    </div>
  );
}

function ApproveRow({ status, hash }: { status: CreateOrderStatus; hash?: Address | undefined }) {
  const t = useTranslations("Swap");
  const chainId = useCurrentChainId();

  const text = useMemo(() => {
    switch (status) {
      case CreateOrderStatus.INITIAL:
        return "Approve USDT";
      case CreateOrderStatus.ERROR_APPROVE:
        return "Failed to approve USDT";
      case CreateOrderStatus.LOADING_APPROVE:
        return "Approving USDT";
      case CreateOrderStatus.PENDING_APPROVE:
        return "Approve USDT";
      default:
        return "Approved USDT";
    }
  }, [status]);

  const isDisabled = useMemo(() => {
    return status !== CreateOrderStatus.LOADING_APPROVE;
  }, [status]);

  const icon = useMemo(() => {
    switch (status) {
      case CreateOrderStatus.ERROR_APPROVE:
        return <Svg className="text-red-light" iconName="warning" size={20} />;
      case CreateOrderStatus.LOADING_APPROVE:
        return <Preloader size={20} />;
      case CreateOrderStatus.PENDING_APPROVE:
        return (
          <>
            <Preloader type="linear" />
            <span className="text-secondary-text text-14">{t("proceed_in_your_wallet")}</span>
          </>
        );
      default:
        return <Svg className="text-green" iconName="done" size={20} />;
    }
  }, [status, t]);

  return (
    <div className="grid grid-cols-[32px_auto_1fr] gap-2 h-10">
      <div className="flex items-center h-full">
        <div
          className={clsxMerge(
            "p-1 rounded-full h-8 w-8",
            isDisabled ? "bg-tertiary-bg" : "bg-green-bg",
            status === CreateOrderStatus.ERROR_APPROVE && "bg-red-bg",
          )}
        >
          <Svg
            className={clsxMerge(
              "rotate-90",
              isDisabled ? "text-tertiary-text" : "text-green",
              status === CreateOrderStatus.ERROR_APPROVE && "text-red-light",
            )}
            iconName="swap"
          />
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <span className={clsx("text-14", isDisabled ? "text-tertiary-text" : "text-primary-text")}>
          {text}
        </span>
      </div>
      <div className="flex items-center gap-2 justify-end">
        {hash && (
          <a target="_blank" href={getExplorerLink(ExplorerLinkType.TRANSACTION, hash, chainId)}>
            <IconButton iconName="forward" />
          </a>
        )}
        {icon}
      </div>
    </div>
  );
}

function Rows({ children }: PropsWithChildren<{}>) {
  return <div className="flex flex-col gap-5">{children}</div>;
}

function CreateOrderActionButton() {
  const t = useTranslations("Swap");

  const { handleCreateOrder } = useCreateOrder();

  const { status, approveHash, depositHash, confirmOrderHash } = useCreateOrderStatusStore();

  if (status !== CreateOrderStatus.INITIAL) {
    return (
      <Rows>
        <ApproveRow hash={approveHash} status={status} />
        <ConfirmOrderRow hash={confirmOrderHash} status={status} />
        <DepositRow hash={depositHash} status={status} />
      </Rows>
    );
  }

  return (
    <Button onClick={() => handleCreateOrder("1")} fullWidth>
      Create lending order
    </Button>
  );
}

export default function ReviewLendingOrderDialog({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) {
  const [isEditApproveActive, setEditApproveActive] = React.useState(false);

  const { status, setStatus } = useCreateOrderStatusStore();

  useEffect(() => {
    if (
      (status === CreateOrderStatus.ERROR_APPROVE ||
        status === CreateOrderStatus.ERROR_DEPOSIT ||
        status === CreateOrderStatus.ERROR_CONFIRM_ORDER ||
        status === CreateOrderStatus.SUCCESS) &&
      !isOpen
    ) {
      setTimeout(() => {
        setStatus(CreateOrderStatus.INITIAL);
      }, 400);
    }
  }, [isOpen, setStatus, status]);

  return (
    <DrawerDialog isOpen={isOpen} setIsOpen={setIsOpen}>
      <DialogHeader onClose={() => setIsOpen(false)} title={"Review lending order"} />

      <div className="card-spacing-x card-spacing-b min-w-[600px]">
        <div className="bg-tertiary-bg rounded-3 py-4 px-5 mb-4">
          <p className="text-secondary-text text-14">Loan amount</p>
          <div className="flex justify-between items-center my-1">
            <span className="font-medium text-20">1000</span>
            <span className="flex items-center gap-2">
              <Image src={"/images/tokens/placeholder.svg"} alt={"USDT"} width={32} height={32} />
              <span>USDT</span>
              <Badge variant={BadgeVariant.STANDARD} standard={Standard.ERC20} />
            </span>
          </div>
          <p className="text-tertiary-text text-14">$1,000.00</p>
        </div>
        {status === CreateOrderStatus.INITIAL && (
          <>
            <div className="flex flex-col gap-2 mb-5">
              <LendingOrderDetailsRow
                title="Margin positions duration"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Lending order deadline"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Interest rate per month"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Interest rate for the entire period"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="You will receive for the entire period"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Leverage"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow title="LTV" value={"30 days"} tooltipText="Tooltip text" />
              <LendingOrderDetailsRow
                title="Accepted collateral tokens"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Tokens allowed for trading"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Minimum borrowing amount"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Order currency limit"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="May initiate liquidation"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Pays the liquidation deposit"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Liquidation fee (for liquidator)"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Liquidation fee (for lender)"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
              <LendingOrderDetailsRow
                title="Liquidation price source"
                value={"30 days"}
                tooltipText="Tooltip text"
              />
            </div>
            <div
              className={clsx(
                "bg-tertiary-bg rounded-3 flex justify-between items-center px-5 py-2 min-h-12 mt-5 gap-5 mb-5",
                // parseUnits(amountToApprove, paymentToken.token.decimals) <
                //   paymentToken.price * BigInt(tokensToList.length) && "pb-[26px]",
              )}
            >
              <div className="flex items-center gap-1 text-secondary-text whitespace-nowrap">
                <Tooltip
                  iconSize={20}
                  text={
                    " In order to make a swap with ERC-20 token you need to give the DEX contract permission to withdraw your tokens. All DEX'es require this operation. Here you are specifying the amount of tokens that you allow the contract to transfer on your behalf. Note that this amount never expires."
                  }
                />
                <span className="text-14">Approve amount</span>
              </div>
              <div className="flex items-center gap-2 flex-grow justify-end">
                {!isEditApproveActive ? (
                  <span className="text-14">
                    {1000} {"USDT"}
                  </span>
                ) : (
                  <div className="flex-grow">
                    <div className="relative w-full flex-grow">
                      <Input
                        // isError={
                        //   parseUnits(amountToApprove, paymentToken.token.decimals) <
                        //   paymentToken.price * BigInt(tokensToList.length)
                        // }
                        className="h-8 pl-3"
                        // value={amountToApprove}
                        // onChange={(e) => setAmountToApprove(e.target.value)}
                        type="text"
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-tertiary-text">
                        {"USDT"}
                      </span>
                    </div>
                    {/*{parseUnits(amountToApprove, paymentToken.token.decimals) <*/}
                    {/*  paymentToken.price * BigInt(tokensToList.length) && (*/}
                    {/*  <span className="text-red-light absolute text-12 translate-y-0.5">*/}
                    {/*    Must be higher or equal{" "}*/}
                    {/*    {formatUnits(*/}
                    {/*      paymentToken.price * BigInt(tokensToList.length),*/}
                    {/*      paymentToken.token.decimals,*/}
                    {/*    )}*/}
                    {/*  </span>*/}
                    {/*)}*/}
                  </div>
                )}
                {!isEditApproveActive ? (
                  <Button
                    size={ButtonSize.EXTRA_SMALL}
                    colorScheme={ButtonColor.LIGHT_GREEN}
                    onClick={() => setEditApproveActive(true)}
                  >
                    Edit
                  </Button>
                ) : (
                  <Button
                    // disabled={
                    //   parseUnits(amountToApprove, paymentToken.token.decimals) <
                    //   paymentToken.price * BigInt(tokensToList.length)
                    // }
                    size={ButtonSize.EXTRA_SMALL}
                    colorScheme={ButtonColor.LIGHT_GREEN}
                    onClick={() => setEditApproveActive(false)}
                  >
                    Save
                  </Button>
                )}
              </div>
            </div>{" "}
          </>
        )}

        <CreateOrderActionButton />
      </div>
    </DrawerDialog>
  );
}
