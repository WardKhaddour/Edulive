import { ArrowUpIcon } from '@/assets/icons'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

type AccordionContextValue = {
  items: Map<string, boolean>
  registerItem: (id: string) => void
  unregisterItem: (id: string) => void
  toggleItem: (id: string) => void
  closeAll: () => void
}

type ItemContextValue = {
  id: string
}

const AccordionContext = createContext<AccordionContextValue>({
  items: new Map(),
  toggleItem: () => {},
  closeAll: () => {},
  registerItem: () => {},
  unregisterItem: () => {},
})

const ItemContext = createContext<ItemContextValue>({
  id: '',
})

type Props = {
  children: React.ReactNode
  defaultActive?: string
  alwaysOpen?: boolean
}

export const Accordion = ({ children, defaultActive, alwaysOpen }: Props) => {
  const [items, setItems] = useState<Map<string, boolean>>(() => {
    if (defaultActive) {
      const initialItems = new Map()
      initialItems.set(defaultActive, true)

      return initialItems
    }
    return new Map()
  })

  const registerItem = useCallback((id: string) => {
    setItems(items => {
      const updatedItems = new Map(items)
      updatedItems.set(id, Boolean(updatedItems.get(id)))

      return updatedItems
    })
  }, [])

  const unregisterItem = useCallback(
    (id: string) => {
      setItems(items => {
        if (id === defaultActive) {
          return items
        }
        const updatedItems = new Map(items)
        updatedItems.delete(id)
        return updatedItems
      })
    },
    [defaultActive],
  )

  const toggleItem = (id: string) => {
    if (alwaysOpen) {
      return setItems(items => {
        const updatedItems = new Map(items)
        updatedItems.set(id, !items.get(id))
        return updatedItems
      })
    }
    return setItems(items => {
      const updatedItems = new Map(items)
      updatedItems.forEach((_, key) => {
        updatedItems.set(key, id === key && !items.get(id))
      })
      return updatedItems
    })
  }

  const closeAll = () => {
    setItems(items => {
      const updatedItems = new Map(items)
      updatedItems.forEach((_, key) => {
        updatedItems.set(key, false)
      })
      return updatedItems
    })
  }

  return (
    <AccordionContext.Provider
      value={{
        items,
        registerItem,
        unregisterItem,
        toggleItem,
        closeAll,
      }}
    >
      {children}
    </AccordionContext.Provider>
  )
}

type ItemProps = {
  id: string
  children?: React.ReactNode
}
const Item: React.FC<ItemProps> = ({ id, children }) => {
  const { registerItem, unregisterItem } = useContext(AccordionContext)

  useEffect(() => {
    registerItem(id)
    return () => unregisterItem(id)
  }, [registerItem, unregisterItem, id])

  return <ItemContext.Provider value={{ id }}>{children}</ItemContext.Provider>
}

type HeaderProps =
  | {
      children: React.ReactNode
      render?: never
    }
  | {
      render: (isActive: boolean, onClick: () => void) => React.ReactNode
      children?: never
    }

const Header = ({ children, render }: HeaderProps) => {
  const { toggleItem, items } = useContext(AccordionContext)
  const { id } = useContext(ItemContext)

  if (render) {
    return render(Boolean(items.get(id)), () => toggleItem(id))
  }

  return (
    <div
      onClick={() => toggleItem(id)}
      className='flex items-center justify-between'
    >
      <div className='w-full'>
        <h3 className='flex cursor-pointer justify-between gap-2'>
          {children}
          <ArrowUpIcon
            className={`mt-1 w-8 transition-all duration-300 sm:w-5 ${items.get(id) ? 'rotate-0 text-primary' : '-rotate-180 text-grey'} `}
          />
        </h3>
      </div>
    </div>
  )
}

type BodyProps = {
  children: React.ReactNode
}

const Body = ({ children }: BodyProps) => {
  const { items } = useContext(AccordionContext)
  const { id } = useContext(ItemContext)

  return (
    <div
      className={`overflow-auto transition-all duration-300 ${items.get(id) ? 'max-h-96' : 'max-h-0'}`}
    >
      {children}
    </div>
  )
}

Accordion.Item = Item
Accordion.Header = Header
Accordion.Body = Body
