export interface Quantity {
  value: string;
  unit: string;
}

export function speedQuantity(bps: number | undefined): Quantity | undefined {
  if (bps == null) {
    return;
  }
  if (bps >= 1e9) {
    const gbps = bps / 1e9;
    return { value: gbps.toFixed(gbps >= 100 ? 0 : 2), unit: "Gbps" };
  }
  if (bps >= 1e6) {
    const mbps = bps / 1e6;
    return { value: mbps.toFixed(mbps >= 100 ? 0 : 2), unit: "Mbps" };
  }
  const kbps = bps / 1e3;
  return { value: kbps.toFixed(kbps >= 100 ? 0 : 2), unit: "Kbps" };
}

export function latencyQuantity(ms: number | undefined): Quantity | undefined {
  if (ms == null) {
    return;
  }
  return { value: ms.toFixed(ms >= 100 ? 0 : 1), unit: "ms" };
}

export function formatQuantity(quantity: Quantity | undefined): string | undefined {
  return quantity && `${quantity.value} ${quantity.unit}`;
}

export const formatSpeed = (bps: number | undefined) => formatQuantity(speedQuantity(bps));
export const formatLatency = (ms: number | undefined) => formatQuantity(latencyQuantity(ms));

export function formatPercent(ratio: number): string {
  return `${(ratio * 100).toFixed(1)}%`;
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1e9) {
    const gbs = bytes / 1e9;
    return `${gbs.toFixed(gbs >= 100 ? 0 : 2)} GB`;
  }
  if (bytes >= 1e6) {
    const mbs = bytes / 1e6;
    return `${mbs.toFixed(mbs >= 100 ? 0 : 2)} MB`;
  }
  if (bytes >= 1e3) {
    const kbs = bytes / 1e3;
    return `${kbs.toFixed(kbs >= 100 ? 0 : 2)} kB`;
  }
  return `${bytes} B`;
}

export function formatDuration(ms: number): string {
  return `${(ms / 1000).toFixed(1)} s`;
}
