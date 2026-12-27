import { Agent, Community } from '../types';

export function transferFood(
  donor: Agent,
  receiver: Agent,
  requestedAmount: number
): number {
  if (
    donor.id === receiver.id ||
    !donor.isAlive ||
    !receiver.isAlive ||
    !Number.isFinite(requestedAmount) ||
    requestedAmount <= 0
  ) {
    return 0;
  }

  const amount = Math.floor(requestedAmount);
  let remaining = amount;
  let transferred = 0;

  for (const item of donor.inventory) {
    if (remaining <= 0) break;

    if (item.category !== 'food' || item.amount <= 0) {
      continue;
    }

    const quantity = Math.min(item.amount, remaining);

    item.amount -= quantity;
    remaining -= quantity;
    transferred += quantity;

    const receiverItem = receiver.inventory.find(
      i => i.itemId === item.itemId
    );

    if (receiverItem) {
      receiverItem.amount += quantity;
    } else {
      receiver.inventory.push({
        ...item,
        amount: quantity
      });
    }
  }

  return transferred;
}

export function depositToCommunityStorage(
  agent: Agent,
  community: Community,
  category: 'food' | 'wood' | 'stone' | 'ore',
  amount: number
): boolean {
  const item = agent.inventory.find(i => i.category === category && i.amount >= amount);
  if (!item || amount <= 0) return false;

  item.amount -= amount;
  community.storage.resources[category] += amount;
  return true;
}

export function withdrawFromCommunityStorage(
  agent: Agent,
  community: Community,
  category: 'food' | 'wood' | 'stone' | 'ore',
  amount: number
): boolean {
  if (community.storage.resources[category] < amount || amount <= 0) return false;
  if (community.storage.accessPolicy === 'restricted' && community.leaderId !== agent.id) return false;

  community.storage.resources[category] -= amount;

  const invItem = agent.inventory.find(i => i.category === category);
  if (invItem) {
    invItem.amount += amount;
  } else {
    agent.inventory.push({
      itemId: `${category}_stored`,
      name: category.charAt(0).toUpperCase() + category.slice(1),
      category: category === 'food' ? 'food' : 'material',
      amount,
      quality: 5
    });
  }
  return true;
}
