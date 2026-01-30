import { useState } from "react";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  CardFooter,
  Badge,
  ProgressBar,
  StatCard,
  Tag,
  Avatar,
  Tooltip,
  SkeletonLoader,
  Modal,
} from "../index";

export default function DesignSystemDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            FocusFlow Design System
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            A clean, neutral, and accessible component library built with
            Tailwind CSS.
          </p>
        </div>

        {/* Buttons */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold border-b border-slate-200 pb-2">
            Buttons
          </h2>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-4 items-center">
              <Button>Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="danger">Danger Button</Button>
              <Button variant="success">Success Button</Button>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <Button size="small">Small</Button>
              <Button size="medium">Medium</Button>
              <Button size="large">Large</Button>
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <Button disabled>Disabled</Button>
              <Button loading>Loading</Button>
              <Button onClick={toggleLoading} loading={loading}>
                Click to Load
              </Button>
            </div>
          </div>
        </section>

        {/* Badges & Tags */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold border-b border-slate-200 pb-2">
            Badges & Tags
          </h2>
          <div className="flex flex-wrap gap-4">
            <Badge variant="default">Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success" dot>
              Success
            </Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="neutral">Neutral</Badge>
          </div>
          <div className="flex flex-wrap gap-4">
            <Tag label="React" />
            <Tag label="Tailwind" variant="primary" />
            <Tag
              label="Removable"
              onRemove={() => alert("Removed!")}
              variant="danger"
            />
          </div>
        </section>

        {/* Avatars */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold border-b border-slate-200 pb-2">
            Avatars
          </h2>
          <div className="flex flex-wrap gap-4 items-end">
            <Avatar size="small" initials="SM" />
            <Avatar size="medium" initials="MD" status="online" />
            <Avatar size="large" initials="LG" status="busy" />
            <Avatar size="xlarge" initials="XL" status="offline" bordered />
            <Avatar
              size="large"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="User"
              status="online"
            />
          </div>
        </section>

        {/* Cards & Stats */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold border-b border-slate-200 pb-2">
            Cards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card hover>
              <CardHeader>
                <CardTitle>Standard Card</CardTitle>
              </CardHeader>
              <CardBody>
                This is a standard card with hover effect. It contains body text
                and actions below.
              </CardBody>
              <CardFooter>
                <Button size="small" variant="secondary">
                  Action
                </Button>
              </CardFooter>
            </Card>

            <StatCard
              title="Total Revenue"
              value="$45,231"
              trend="20.1%"
              trendDirection="up"
              color="emerald"
            />

            <StatCard
              title="Active Users"
              value="2,450"
              trend="15%"
              trendDirection="down"
              color="rose"
            />
          </div>
        </section>

        {/* Progress Bars */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold border-b border-slate-200 pb-2">
            Progress
          </h2>
          <div className="space-y-4 max-w-xl">
            <ProgressBar value={30} label="Basic Progress" showLabel />
            <ProgressBar
              value={60}
              variant="success"
              label="Success"
              showLabel
            />
            <ProgressBar
              value={45}
              variant="gradient"
              label="Gradient Streak"
              showLabel
              animated
            />
          </div>
        </section>

        {/* Loaders */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold border-b border-slate-200 pb-2">
            Loading State
          </h2>
          <Card className="max-w-md">
            <CardBody className="space-y-4">
              <div className="flex items-center gap-4">
                <SkeletonLoader variant="circular" width={48} height={48} />
                <div className="space-y-2 flex-1">
                  <SkeletonLoader variant="text" height={16} width="60%" />
                  <SkeletonLoader variant="text" height={12} width="40%" />
                </div>
              </div>
              <SkeletonLoader
                variant="rectangular"
                height={100}
                className="w-full"
              />
            </CardBody>
          </Card>
        </section>

        {/* Interactive (Modal & Tooltip) */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold border-b border-slate-200 pb-2">
            Interactive
          </h2>
          <div className="flex gap-4">
            <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>

            <Tooltip content="I am a helpful tooltip!" position="top">
              <Button variant="secondary">Hover me (Top)</Button>
            </Tooltip>

            <Tooltip content="On the right" position="right">
              <Button variant="ghost">Hover me (Right)</Button>
            </Tooltip>
          </div>
        </section>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Design System Modal"
          footer={
            <>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsModalOpen(false)}>Confirm</Button>
            </>
          }
        >
          <p className="text-slate-600">
            This utilizes a React Portal to render outside the DOM hierarchy. It
            includes a backdrop blur and focus management.
          </p>
        </Modal>
      </div>
    </div>
  );
}
