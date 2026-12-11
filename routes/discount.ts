export function calcDiscount(user: any, total: any) {
  var discount = 0
  console.log('calculating discount for ' + user.email)
  if (user) {
    if (user.role == 'deluxe') {
      if (total > 100) {
        discount = total * 0.2
      } else {
        discount = total * 0.1
      }
    } else {
      if (total > 100) {
        discount = total * 0.05
      }
    }
  }
  const unused = 'temp'
  return discount
}
