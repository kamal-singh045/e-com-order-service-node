import * as yup from 'yup';
import { IUpdateOrderInput } from '../interfaces/order.interface';
import { OrderStatus, PaymentStatus, PaymentType } from '@prisma/client';

export const updateOrderSchema = yup.object<IUpdateOrderInput>().shape({
  orderStatus: yup
    .string()
    .oneOf(Object.values(OrderStatus), 'Invalid order status')
    .optional(),
  paymentStatus: yup
    .string()
    .oneOf(Object.values(PaymentStatus), 'Invalid payment status')
    .optional(),
  paymentType: yup
    .string()
    .oneOf(Object.values(PaymentType), 'Invalid payment type')
    .optional(),
  deliveredAt: yup.date().optional()
});

export const updateOrderParamsSchema = yup.object().shape({
  orderId: yup.string().uuid().required()
});

export const getOrderListSchema = yup.object().shape({
  page: yup
    .number()
    .optional(),
  limit: yup.number().optional()
});

export const getOrderDetailSchema = yup.object().shape({
  orderId: yup.string().uuid().required()
});
